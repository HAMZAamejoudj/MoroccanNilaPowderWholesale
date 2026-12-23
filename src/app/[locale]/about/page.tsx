import { contentRoute } from "@/lib/page";

const route = contentRoute("about", "about", true);
export const generateMetadata = route.generateMetadata;
export default route.Page;
