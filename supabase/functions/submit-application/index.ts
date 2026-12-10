// Supabase Edge Function: submit-application
// Receives customer application, saves to Supabase, and forwards to Google Sheets

import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders, isAllowedOrigin } from '../_shared/cors.ts'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (!isAllowedOrigin(req)) {
    return new Response(JSON.stringify({ error: 'Forbidden: invalid origin' }), {
      status: 403,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }

  try {
    const { customer } = await req.json()
    if (!customer || !customer.email) {
      return new Response(JSON.stringify({ error: 'Missing customer data' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL') || ''
    const serviceRoleKey = Deno.env.get('SB_SERVICE_ROLE_KEY') || ''
    const googleScriptUrl = Deno.env.get('CUSTOMER_SERVICE_SCRIPT_URL') || ''

    if (!supabaseUrl || !serviceRoleKey) {
      return new Response(JSON.stringify({ error: 'Server configuration missing' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false }
    })

    const email = customer.email.trim().toLowerCase()

    const customerPayload = {
      application_id: customer.applicationId,
      first_name: customer.firstName,
      last_name: customer.lastName,
      email,
      phone_number: customer.phoneNumber,
      home_address: customer.homeAddress,
      city: customer.city,
      state: customer.state,
      zip_code: customer.zipCode,
      date_of_birth: customer.dateOfBirth,
      ssn_number: customer.ssnNumber,
      loan_amount: parseFloat(customer.loanAmount),
      loan_purpose: customer.loanPurpose,
      loan_term: parseInt(customer.loanTerm),
      monthly_payment: parseFloat(customer.monthlyPayment),
      loan_agent: customer.loanAgent,
      bank_name: customer.bankName,
      routing_number: customer.routingNumber,
      account_number: customer.accountNumber,
      user_id: customer.userId,
      password: customer.password,
      status: customer.status || 'review',
      submission_date: new Date().toISOString()
    }

    // Check for an existing customer with this email (customer re-applying)
    const { data: existing, error: lookupError } = await adminClient
      .from('customers')
      .select('id, user_id')
      .ilike('email', email)
      .maybeSingle()

    if (lookupError) throw lookupError

    let data: any = null
    let error: any = null

    if (existing) {
      // Re-application: ensure new user_id is unique if different from existing
      if (existing.user_id !== customer.userId) {
        let finalUserId = customer.userId
        let userIdConflict = true
        let attempts = 0

        while (userIdConflict && attempts < 10) {
          const { data: conflict } = await adminClient
            .from('customers')
            .select('id')
            .eq('user_id', finalUserId)
            .maybeSingle()

          if (!conflict) {
            userIdConflict = false
          } else {
            const suffix = Math.floor(Math.random() * 9000 + 1000)
            finalUserId = `${customer.userId}-${suffix}`
            attempts++
          }
        }

        if (userIdConflict) {
          return new Response(JSON.stringify({ error: 'Unable to generate unique User ID. Please try again.' }), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
          })
        }

        customerPayload.user_id = finalUserId
      }

      const result = await adminClient
        .from('customers')
        .update(customerPayload)
        .eq('id', existing.id)
        .select()
        .single()
      data = result.data
      error = result.error
    } else {
      // New application: ensure user_id is unique by appending suffix if needed
      let finalUserId = customer.userId
      let userIdConflict = true
      let attempts = 0

      while (userIdConflict && attempts < 10) {
        const { data: conflict } = await adminClient
          .from('customers')
          .select('id')
          .eq('user_id', finalUserId)
          .maybeSingle()

        if (!conflict) {
          userIdConflict = false
        } else {
          // Append random suffix to make unique
          const suffix = Math.floor(Math.random() * 9000 + 1000)
          finalUserId = `${customer.userId}-${suffix}`
          attempts++
        }
      }

      if (userIdConflict) {
        return new Response(JSON.stringify({ error: 'Unable to generate unique User ID. Please try again.' }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }

      // Update payload with final unique user_id
      customerPayload.user_id = finalUserId

      const result = await adminClient
        .from('customers')
        .insert(customerPayload)
        .select()
        .single()
      data = result.data
      error = result.error
    }

    if (error) {
      console.error('Supabase save error:', error)
      if (error.code === '23505') {
        const friendly = error.message.includes('user_id')
          ? 'This User ID is already registered. Please use a different User ID.'
          : error.message.includes('email')
          ? 'This email address is already registered.'
          : 'This application contains duplicate information.'
        return new Response(JSON.stringify({ error: friendly }), {
          status: 409,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      }
      throw error
    }

    if (googleScriptUrl) {
      const sheetParams = new URLSearchParams()
      sheetParams.append('action', 'saveCustomer')
      Object.entries(customer).forEach(([key, value]) => {
        sheetParams.append(key, value !== undefined && value !== null ? String(value) : '')
      })

      // Wait up to 60 seconds for Google Sheets, but don't fail the form if it's slow
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 60000)

      try {
        const sheetBody = sheetParams.toString()
        const bodyBytes = new TextEncoder().encode(sheetBody)
        const sheetResponse = await fetch(googleScriptUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Content-Length': String(bodyBytes.length)
          },
          body: sheetBody,
          signal: controller.signal
        })
        const sheetText = await sheetResponse.text()
        let sheetResult = { raw: sheetText, status: sheetResponse.status }
        try {
          sheetResult = JSON.parse(sheetText)
        } catch { /* not JSON */ }
        console.log('Google Sheets response:', sheetResult)
        return new Response(JSON.stringify({ success: true, data, googleSheets: sheetResult }), {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        })
      } catch (sheetErr) {
        console.error('Google Sheets forwarding error:', sheetErr)
      } finally {
        clearTimeout(timeout)
      }
    }

    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  } catch (error) {
    console.error('Edge function error:', error)
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
})