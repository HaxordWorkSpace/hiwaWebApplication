import LegalLayout from "@/components/legal/LegalLayout";
import { deleteAccountDocument } from "@/data/legal/deleteAccount";

const DeleteAccount = () => (
  <LegalLayout document={deleteAccountDocument} canonicalPath="/delete-account" />
);

export default DeleteAccount;
