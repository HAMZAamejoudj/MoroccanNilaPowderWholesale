import { contentRoute } from "@/lib/page";

const route = contentRoute("private-label", "privateLabel", true);
export const generateMetadata = route.generateMetadata;
export default route.Page;
