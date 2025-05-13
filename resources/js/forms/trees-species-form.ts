import { translate } from "@/lib/metadata"
import { Field } from "@/modules/form/lib/field"
import { Model } from "@/modules/form/lib/model"
import { EmailRule } from "@/modules/form/rules/email"
import { RequiredRule } from "@/modules/form/rules/required"
import { StringRule } from "@/modules/form/rules/string"

export class treeSpeciesForm extends Model {
	get firstName(): Field {
		return this.field(
			"firstName",
			translate("First Name"),
			this.initData?.firstName ?? "",
		)
	}
	get lastName(): Field {
		return this.field(
			"lastName",
			translate("Last Name"),
			this.initData?.lastName ?? "",
		)
	}

	get phone(): Field {
		return this.field("phone", translate("phone"), this.initData?.phone ?? "")
	}

	get email(): Field {
		return this.field("email", translate("Email"), this.initData?.email ?? "")
	}

	get message(): Field {
		return this.field(
			"message",
			translate("Enter Your Message"),
			this.initData?.message ?? "",
		)
	}
	get recap(): Field {
		return this.field(
			"recap",
			translate("Recaptcha"),
			this.initData?.recap ?? "",
		)
	}
	get rules(): any[] {
		return [
			[[this.firstName, this.lastName, this.email, this.message], RequiredRule],
			[[this.firstName, this.lastName], StringRule],
			[[this.email], EmailRule],
		]
	}
}
