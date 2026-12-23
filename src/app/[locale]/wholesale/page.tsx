import { contentRoute } from "@/lib/page";

const route = contentRoute("wholesale", "wholesale", true);
export const generateMetadata = route.generateMetadata;
export default route.Page;
