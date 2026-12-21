import { servicePage } from '@/site/pages/service';

const route = servicePage('accounts');
export const generateMetadata = route.localizedMetadata;
export default route.LocalizedPage;
