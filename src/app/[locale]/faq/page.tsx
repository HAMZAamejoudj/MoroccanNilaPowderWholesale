import { contentRoute } from "@/lib/page";

const route = contentRoute("faq", "faq", true);
export const generateMetadata = route.generateMetadata;
export default route.Page;
