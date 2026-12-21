import { servicePage } from '@/site/pages/service';

const route = servicePage('terms');
export const generateMetadata = route.localizedMetadata;
export default route.LocalizedPage;
