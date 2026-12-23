import { contentRoute } from "@/lib/page";

const route = contentRoute("privacy", "privacy", false);
export const generateMetadata = route.generateMetadata;
export default route.Page;
