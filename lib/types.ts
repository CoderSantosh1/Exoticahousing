export type EnquiryField = "name" | "phone" | "email" | "message" | "agreement";
export type CareerField = EnquiryField | "resume";
export type FieldErrors<K extends string> = Partial<Record<K, string>>;

/** JSON returned by /api/enquiry and /api/career */
export type FormResponse<K extends string = string> =
  | { status: "success" }
  | { status: "error"; message: string; errors?: FieldErrors<K> };
