import type { Category as CmsCategory } from "../db/models/category";
import type { CategoryLocal as CmsCategoryLocal } from "../db/models/category-local";
import type { Content as CmsContent } from "../db/models/content";
import type { ContentCategory as CmsContentCategory } from "../db/models/content-category";
import type { ContentLocal as CmsContentLocal } from "../db/models/content-local";
import type { FriendlyUrl as CmsFriendlyUrl } from "../db/models/friendly-url";
import type { Seo as CmsSeo } from "../db/models/seo";

export interface Content extends CmsContent {
	url?: string;
	typeUrl?: string;
	contentCategories?: ContentCategory[];
	categories?: Category[];
	locals?: ContentLocal[];
	local?: ContentLocal;
}

export interface ContentLocal extends CmsContentLocal {
	content?: Content;
}

export interface ContentCategory extends CmsContentCategory {
	content?: Content;
	category?: Category;
}

export interface Category extends CmsCategory {
	url?: string;
	typeUrl?: string;
	locals?: CategoryLocal[];
	local?: CategoryLocal;
	contentCategories?: ContentCategory[];
	contents?: Content[];
	parent?: Category;
	children?: Category[];
	parents?: Category[];
}

export interface CategoryLocal extends CmsCategoryLocal {
	category?: Category;
}

export interface Seo extends CmsSeo {}

export interface FriendlyUrl extends CmsFriendlyUrl {}
