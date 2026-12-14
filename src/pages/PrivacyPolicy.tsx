import LegalLayout from "@/components/legal/LegalLayout";
import { privacyDocument } from "@/data/legal/privacy";

const PrivacyPolicy = () => (
  <LegalLayout document={privacyDocument} canonicalPath="/privacy-policy" />
);

export default PrivacyPolicy;
