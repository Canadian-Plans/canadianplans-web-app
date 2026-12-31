import { CpAsset } from '@canadian-plans/ui/canadian-plans';
import { redesignAssets, type RedesignAssetKey } from '@content/home-redesign';

export const categoryAsset = (key: RedesignAssetKey) => <CpAsset asset={redesignAssets[key]} />;
