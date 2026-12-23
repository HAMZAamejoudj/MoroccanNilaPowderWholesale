import { contentRoute } from "@/lib/page";

const route = contentRoute("guide", "guide", true);
export const generateMetadata = route.generateMetadata;
export default route.Page;
