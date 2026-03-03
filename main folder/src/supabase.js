import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zgwieehpxfkzyjrzcwfy.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpnd2llZWhweGZrenlqcnpjd2Z5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc3Njk1ODksImV4cCI6MjA4MzM0NTU4OX0.UBBlYi0hJaqRlIpId0i2LSamzngM4ySH0V4wT5sUiEI";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
