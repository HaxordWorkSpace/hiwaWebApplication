import LegalLayout from "@/components/legal/LegalLayout";
import { termsDocument } from "@/data/legal/terms";

const TermsOfService = () => (
  <LegalLayout document={termsDocument} canonicalPath="/terms-of-service" />
);

export default TermsOfService;
