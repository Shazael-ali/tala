import type { Menu as MenuEntity } from "../db/models/menu";

export interface Menu extends MenuEntity {
	createdAt: string;
	updatedAt: string;
}

export type MenuItem = {
	id: string;
	url: string;
	type: string;
	tab: number;
	image: any;
	classes: string;
	locals: Array<{
		language: string;
		label: string;
		title: string;
		description: string;
	}>;
	children?: Array<MenuItem>;
};
