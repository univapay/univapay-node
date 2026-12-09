/**
 *  @module Resources/Platforms
 */

import { AuthParams, HTTPMethod, SendData } from "../api/RestAPI.js";

import { CardBrand } from "./common/enums.js";
import { PlatformConfiguration as PlatformConfig, PlatformItem } from "./common/Platform.js";
import { WithConfig } from "./common/types.js";
import { CRUDResource } from "./CRUDResource.js";
import { DefinedRoute } from "./Resource.js";
import { PaymentType } from "./TransactionTokens.js";

/* Request */

/* Response */
export interface PlatformConfigurationItem extends PlatformItem, WithConfig<PlatformConfig> {
    supportedPaymentTypes?: PaymentType[];
    supportedCardBrands?: CardBrand[];
}

export type ResponsePlatformConfiguration = Readonly<PlatformConfigurationItem>;

export type PublicPlatformConfiguration = {
    defaultLanguage: string;
    supportedLanguages: string[];
    country: string;
    timeZone: string;
    logoUri?: string | null;
    displayImages: PlatformConfig["displayImages"];
};

export type PublicPlatformItem = {
    domain: string;
    name: string;
    ownerId: string | null;
    merchantConsoleUrl: string;
    configuration: PublicPlatformConfiguration;
};

export type ResponsePublicPlatformConfiguration = Readonly<PublicPlatformItem>;

export class Platforms extends CRUDResource {
    private _getConfiguration?: DefinedRoute;
    getConfiguration(data?: SendData<void>, auth?: AuthParams): Promise<ResponsePlatformConfiguration> {
        this._getConfiguration =
            this._getConfiguration ?? this.defineRoute(HTTPMethod.GET, "/platform", { requireAuth: false });
        return this._getConfiguration(data, auth);
    }

    private _getPublicConfiguration?: DefinedRoute;
    getPublicConfiguration(data?: SendData<void>, auth?: AuthParams): Promise<ResponsePublicPlatformConfiguration> {
        this._getPublicConfiguration = this._getPublicConfiguration ?? this.defineRoute(HTTPMethod.GET, "/platform");
        return this._getPublicConfiguration(data, auth);
    }
}
