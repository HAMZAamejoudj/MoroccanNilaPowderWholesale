import { contentRoute } from "@/lib/page";

const route = contentRoute("quality", "quality", true);
export const generateMetadata = route.generateMetadata;
export default route.Page;
