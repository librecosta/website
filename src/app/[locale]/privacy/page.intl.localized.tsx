import { servicePage } from '@/site/pages/service';

const route = servicePage('privacy');
export const generateMetadata = route.localizedMetadata;
export default route.LocalizedPage;
