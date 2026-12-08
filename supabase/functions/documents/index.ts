// Supabase Edge Function: documents
// Handles KYC document and loan agreement database operations via service role.
// Replaces direct frontend table access so RLS can be enabled on these tables.

import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders, isAllowedOrigin } from '../_shared/cors.ts'

function jsonResponse(body: any, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  })
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (!isAllowedOrigin(req)) {
    return jsonResponse({ error: 'Forbidden: invalid origin' }, 403)
  }

  try {
    const { action, data, token, customerAuth } = await req.json()

    if (!action) {
      return jsonResponse({ error: 'Missing action' }, 400)
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL') || ''
    const serviceRoleKey = Deno.env.get('SB_SERVICE_ROLE_KEY') || ''
    const defaultPassword = Deno.env.get('DEFAULT_CUSTOMER_PASSWORD') || 'UpStarLoan#2024'

    if (!supabaseUrl || !serviceRoleKey) {
      return jsonResponse({ error: 'Server configuration missing' }, 500)
    }

    const adminClient = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false }
    })

    const isAdmin = !!token

    // Verify a customer owns the given customer_id using email + password
    const verifyCustomer = async (customerId: string): Promise<boolean> => {
      if (!customerAuth || !customerAuth.email || !customerAuth.password || !customerId) return false
      const { data: customer } = await adminClient
        .from('customers')
        .select('id, password')
        .eq('id', customerId)
        .ilike('email', customerAuth.email.trim())
        .maybeSingle()
      if (!customer) return false
      return customer.password === customerAuth.password || defaultPassword === customerAuth.password
    }

    const requireReadAccess = async (customerId: string): Promise<boolean> => {
      if (isAdmin) return true
      return await verifyCustomer(customerId)
    }

    const validateCustomerExists = async (customerId: string): Promise<boolean> => {
      const { data } = await adminClient
        .from('customers')
        .select('id')
        .eq('id', customerId)
        .maybeSingle()
      return !!data
    }

    switch (action) {
      case 'saveKYCDocument': {
        const { customerId, kycData } = data
        if (!(await validateCustomerExists(customerId))) {
          return jsonResponse({ error: 'Customer not found' }, 404)
        }
        const { data: result, error } = await adminClient
          .from('kyc_documents')
          .insert({ ...kycData, customer_id: customerId })
          .select()
          .single()
        if (error) throw error
        return jsonResponse({ success: true, document: result })
      }

      case 'getCustomerKYCDocuments': {
        const { customerId } = data
        if (!(await requireReadAccess(customerId))) {
          return jsonResponse({ error: 'Unauthorized' }, 401)
        }
        const { data: docs, error } = await adminClient
          .from('kyc_documents')
          .select('*')
          .eq('customer_id', customerId)
          .order('uploaded_at', { ascending: false })
        if (error) throw error
        return jsonResponse({ success: true, documents: docs || [] })
      }

      case 'verifyKYCDocument': {
        if (!isAdmin) return jsonResponse({ error: 'Unauthorized' }, 401)
        const { documentId, verifiedBy, status = 'verified' } = data
        const { data: result, error } = await adminClient
          .from('kyc_documents')
          .update({
            verification_status: status,
            verification_date: new Date().toISOString(),
            verified_by: verifiedBy
          })
          .eq('id', documentId)
          .select()
          .single()
        if (error) throw error
        return jsonResponse({ success: true, document: result })
      }

      case 'saveLoanAgreement': {
        const { customerId, applicationId, agreementData } = data
        if (!(await validateCustomerExists(customerId))) {
          return jsonResponse({ error: 'Customer not found' }, 404)
        }
        const loanAgreement = {
          customer_id: customerId,
          application_id: applicationId,
          agreement_status: agreementData.agreementStatus || 'signed',
          signature_data: agreementData.signatureDataBase64 || null,
          signature_storage_path: agreementData.signatureStoragePath || null,
          signature_storage_url: agreementData.signatureStorageUrl || null,
          agreement_date: new Date().toISOString()
        }
        const { data: result, error } = await adminClient
          .from('loan_applications')
          .insert(loanAgreement)
          .select()
          .single()
        if (error) throw error
        return jsonResponse({ success: true, agreement: result })
      }

      case 'getLoanAgreement': {
        const { customerId } = data
        if (!(await requireReadAccess(customerId))) {
          return jsonResponse({ error: 'Unauthorized' }, 401)
        }
        const { data: result, error } = await adminClient
          .from('loan_applications')
          .select('*')
          .eq('customer_id', customerId)
          .single()
        if (error) {
          if (error.code === 'PGRST116') {
            return jsonResponse({ success: true, agreement: null })
          }
          throw error
        }
        return jsonResponse({ success: true, agreement: result })
      }

      case 'updateAgreementPDF': {
        if (!isAdmin) return jsonResponse({ error: 'Unauthorized' }, 401)
        const { applicationId, pdfStorageUrl, pdfStoragePath } = data
        const { data: result, error } = await adminClient
          .from('loan_applications')
          .update({
            agreement_pdf_url: pdfStorageUrl,
            agreement_pdf_storage_path: pdfStoragePath
          })
          .eq('application_id', applicationId)
          .select()
          .single()
        if (error) throw error
        return jsonResponse({ success: true, agreement: result })
      }

      default:
        return jsonResponse({ error: `Unknown action: ${action}` }, 400)
    }
  } catch (error) {
    console.error('Documents error:', error)
    return jsonResponse({ error: error.message || 'Internal server error' }, 500)
  }
})
