import { contentRoute } from "@/lib/page";

const route = contentRoute("terms", "terms", false);
export const generateMetadata = route.generateMetadata;
export default route.Page;
