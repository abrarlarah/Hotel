import { handleEnquirySubmission } from '@/lib/server/enquiry';

export async function POST(request: Request) {
  return handleEnquirySubmission(request);
}
