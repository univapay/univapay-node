/**
 *  @module Resources/TransactionTokens
 */

import { PaymentError } from "../errors/APIError.js";
import { AuthParams, HTTPMethod, SendData } from "../api/RestAPI.js";

import {
    BankTransferBrand,
    CardBrand,
    CardCategory,
    CardSubBrand,
    CardType,
    OnlineBrand,
    OnlineGateway,
    ProcessingMode,
    QRBrand,
    QRGateway,
} from "./common/enums.js";
import { Metadata, PhoneNumber, WithStoreMerchantName } from "./common/types.js";
import { CRUDAOSItemsResponse, CRUDPaginationParams, CRUDResource } from "./CRUDResource.js";
import { DefinedRoute } from "./Resource.js";

export enum TokenThreeDsMode {
    NORMAL = "normal", // default
    FORCE = "force",
    SKIP = "skip",
    IF_AVAILABLE = "if_available",
}

export type TokenThreeDsIssuerToken = {
    issuerToken: string;
    callMethod: "http_post" | "http_get";
    payload: Record<string, string>;
    paymentType: PaymentType;
    contentType: string;
};

export enum UsageLimit {
    DAILY = "daily",
    WEEKLY = "weekly",
    MONTHLY = "monthly",
    ANNUALLY = "annually",
}

export enum PaymentType {
    CARD = "card",
    EXTERNAL_CARD = "external_card",
    QR_SCAN = "qr_scan",
    KONBINI = "konbini",
    APPLE_PAY = "apple_pay",
    PAIDY = "paidy",
    QR_MERCHANT = "qr_merchant",
    ONLINE = "online",
    BANK_TRANSFER = "bank_transfer",
}

export enum ConvenienceStore {
    SEVEN_ELEVEN = "seven_eleven",
    FAMILY_MART = "family_mart",
    LAWSON = "lawson",
    MINI_STOP = "mini_stop",
    SEICO_MART = "seico_mart",
    PAY_EASY = "pay_easy",
    CIRCLE_K = "circle_k",
    SUNKUS = "sunkus",
    DAILY_YAMAZAKI = "daily_yamazaki",
    YAMAZAKI_DAILY_STORE = "yamazaki_daily_store",
}

export enum TransactionTokenType {
    ONE_TIME = "one_time",
    SUBSCRIPTION = "subscription",
    RECURRING = "recurring",
}

export enum RecurringTokenPrivilege {
    NONE = "none",
    BOUNDED = "bounded",
    INFINITE = "infinite",
}

export enum CvvAuthorizedStatus {
    PENDING = "pending",
    FAILED = "failed",
    CURRENT = "current",
    INACTIVE = "inactive",
}

export enum OnlineCallMethod {
    HTTP_GET = "http_get",
    HTTP_GET_MOBILE = "http_get_mobile",
    HTTP_POST = "http_post",
    SDK = "sdk",
    WEB = "web",
    APP = "app",
}

export enum OSType {
    IOS = "ios",
    ANDROID = "android",
}

export enum ThreeDsStatus {
    SUCCESSFUL = "successful",
    FAILED = "failed",
    ERROR = "error",
    AWAITING = "awaiting",
    PENDING = "pending",
}

/* Request */

export interface TransactionTokenCardData {
    cardholder: string;
    cardNumber: string;
    expMonth: number | string;
    expYear: number | string;
    cvv: string;
    line1?: string;
    line2?: string;
    state?: string;
    city?: string;
    country?: string;
    zip?: string;
    phoneNumber?: PhoneNumber;
    cvvAuthorize?: {
        enabled: boolean;
        status: CvvAuthorizedStatus;
        chargeId?: string;
        credentialsId?: string;
        currency?: string;
    };
    threeDs?: {
        enabled: boolean;
        status: ThreeDsStatus;
        error?: PaymentError;
        exempted?: boolean;
    };
}

export type TransactionTokenExternalCardData = TransactionTokenCardData & {
    gateway: string;
    gatewayTransactionId: string;
};

export interface TransactionTokenQRScanData {
    scannedQR: string;
}

export interface TransactionTokenConvenienceData {
    customerName: string;
    convenienceStore: ConvenienceStore;
    phoneNumber: PhoneNumber;

    /**
     * Time with Time Zone.
     * HH:mm:ss.SSSZ  (e.g: 09:00:00.000+09:00)
     */
    expirationTimeShift?: string;

    /**
     * Interval (e.g P7D)
     */
    expirationPeriod?: string;
}

export interface TransactionTokenOnlineData {
    brand: OnlineBrand;
    callMethod?: OnlineCallMethod; // defaults to OnlineCallMethod.HTTP_POST
    userIdentifier?: string;

    /** @deprecated Use `brand` instead */
    gateway?: OnlineGateway;
}

export interface TransactionTokenPaidyData {
    paidyToken: string;
    phoneNumber?: PhoneNumber;
    shippingAddress: TransactionTokenPaidyBilling;
}
export type TransactionTokenBankTransferData = {
    accountHolderName: string | null;
    accountId: string | null;
    accountNumber: string | null;
    bankCode: string;
    bankName: string;
    branchCode: string | null;
    branchName: string | null;
    brand: BankTransferBrand;

    /**
     * Time with Time Zone.
     * HH:mm:ss.SSSZ  (e.g: 09:00:00.000+09:00)
     */
    expirationTimeShift?: string;

    /**
     * Interval (e.g P7D)
     */
    expirationPeriod?: string;
};

export type TransactionTokenBankTransferCreateData = {
    brand: BankTransferBrand;

    /**
     * Time with Time Zone.
     * HH:mm:ss.SSSZ  (e.g: 09:00:00.000+09:00)
     */
    expirationTimeShift?: string;

    /**
     * Interval (e.g P7D)
     */
    expirationPeriod?: string;
};

export interface TransactionTokenCreateParams {
    paymentType: PaymentType;
    type: TransactionTokenType;
    email?: string;
    usageLimit?: UsageLimit;
    data:
        | TransactionTokenCardData
        | TransactionTokenExternalCardData
        | TransactionTokenQRScanData
        | TransactionTokenConvenienceData
        | TransactionTokenOnlineData
        | TransactionTokenPaidyData
        | TransactionTokenBankTransferCreateData;
    useConfirmation?: boolean;

    threeDs?: {
        mode?: TokenThreeDsMode;
        redirectEndpoint?: string;
        redirectId?: string;
    };

    /**
     * Metadata or stringified JSON object
     */
    metadata?: string | Metadata;
}

export interface TransactionTokenListParams extends CRUDPaginationParams {
    customerId?: string;
    type?: TransactionTokenType;
    search?: string;
    mode?: ProcessingMode;
    paymentType?: PaymentType;

    /**
     * Requires secret
     * id of the token that was replaced by the current token using the renew/replace routes
     */
    previousTransactionTokenId?: string;
}

export interface TransactionTokenUpdateParams {
    email?: string;
    data?: {
        cvv?: string;
        cvvAuthorize?: {
            enabled: boolean;
        };
        cardholder?: string;
        line1?: string;
        line2?: string;
        state?: string;
        city?: string;
        country?: string;
        zip?: string;
        phoneNumber?: {
            countryCode?: string;
            localNumber?: string;
        };
        expirationPeriod?: string;
        expirationTimeShift?: string;
    };

    /**
     * Metadata or stringified JSON object
     */
    metadata?: string | Metadata;
}

export type TransactionTokenRenewParams = {
    data?: {
        email?: string;
        cardholder: string;
        expMonth: number | string;
        expYear: number | string;
        line1?: string;
        line2?: string;
        state?: string;
        city?: string;
        country?: string;
        zip?: string;
        phoneNumber?: {
            countryCode?: string;
            localNumber?: string;
        };
    };
};

export interface TransactionTokenConfirmParams {
    confirmationCode: string;
}

/* Response */
export interface TransactionTokenCardDetails {
    cardholder: string;
    expMonth: number;
    expYear: number;
    lastFour: string;
    brand: CardBrand;
    cardType?: CardType;
    country?: string;
    subBrand?: CardSubBrand;
    issuer?: string;
    category?: CardCategory;
    cardBin?: string;
}

export interface TransactionTokenPaidyBilling {
    line1?: string;
    line2?: string;
    city?: string;
    state?: string;
    zip: string;
}

export interface TransactionTokenCardBilling {
    line1?: string;
    line2?: string;
    state?: string;
    city?: string;
    country?: string;
    zip?: string;
    phoneNumber?: PhoneNumber;
}

export interface TransactionTokenBase {
    cvvAuthorize?: {
        enabled: boolean;
        status: CvvAuthorizedStatus;
        chargeId?: string;
        credentialsId: string;
        currency?: string;
    };
    threeDs?: {
        enabled: boolean;
        status: ThreeDsStatus;
        error?: PaymentError;
        exempted?: boolean;
    };
}

export interface TransactionTokenCardDataItem extends TransactionTokenBase {
    card?: TransactionTokenCardDetails;
    billing?: TransactionTokenCardBilling;
}
export interface TransactionTokenExternalCardDataItem extends TransactionTokenCardDataItem {
    external?: {
        retrievalReferenceNum?: string;
    };
}

export interface TransactionTokenQRScanDataItem extends TransactionTokenBase {
    brand: QRBrand;
    gateway?: QRGateway;
}

export interface TransactionTokenOnlineDataItem extends TransactionTokenBase {
    brand: OnlineBrand;

    /** @deprecated Use `brand` instead */
    gateway?: OnlineGateway;
}

export interface TransactionTokenConvenienceDataItem extends TransactionTokenBase {
    convenienceStore?: ConvenienceStore;
    customerName?: string;
    expirationPeriod?: string;
    expirationTimeShift?: string;
    phoneNumber?: PhoneNumber;
}
export interface TransactionTokenItem<
    TransactionTokenData =
        | TransactionTokenCardDataItem
        | TransactionTokenExternalCardDataItem
        | TransactionTokenQRScanDataItem
        | TransactionTokenConvenienceDataItem
        | TransactionTokenOnlineDataItem
        | TransactionTokenPaidyData
        | TransactionTokenBankTransferData,
    T extends Metadata = Metadata,
> {
    active: boolean;
    id: string;
    storeId: string;
    email: string;
    mode: ProcessingMode;
    createdOn: string;
    lastUsedOn: string;
    type: TransactionTokenType;
    paymentType: PaymentType;
    usageLimit?: UsageLimit;
    confirmed?: boolean;
    previousId?: string;
    data?: TransactionTokenData & {
        cvvAuthorize?: { status: CvvAuthorizedStatus };
        threeDs?: {
            enabled: boolean;
            status: ThreeDsStatus;
            mode?: TokenThreeDsMode;
            redirectEndpoint?: string;
            redirectId?: string;
            error?: PaymentError;
            exempted?: boolean;
        };
    };

    metadata?: T;
}

export type TransactionTokenListItem<T extends Metadata = Metadata> = WithStoreMerchantName<
    TransactionTokenItem<
        | TransactionTokenCardDataItem
        | TransactionTokenExternalCardDataItem
        | TransactionTokenQRScanDataItem
        | TransactionTokenConvenienceDataItem
        | TransactionTokenOnlineDataItem
        | TransactionTokenPaidyData
        | TransactionTokenBankTransferData,
        T
    >
>;

export type ResponseTransactionToken<T extends Metadata = Metadata> = TransactionTokenItem<
    | TransactionTokenCardDataItem
    | TransactionTokenExternalCardDataItem
    | TransactionTokenQRScanDataItem
    | TransactionTokenConvenienceDataItem
    | TransactionTokenOnlineDataItem
    | TransactionTokenPaidyData
    | TransactionTokenBankTransferData,
    T
>;
export type ResponseTransactionTokens<T extends Metadata = Metadata> = CRUDAOSItemsResponse<
    TransactionTokenListItem<T>
>;

export class TransactionTokens extends CRUDResource {
    static requiredParams: string[] = ["paymentType", "type", "data"];

    static routeBase = "/stores/:storeId/tokens";

    create<T extends Metadata = Metadata>(
        data: SendData<TransactionTokenCreateParams>,
        auth?: AuthParams,
    ): Promise<ResponseTransactionToken<T>> {
        return this.defineRoute(HTTPMethod.POST, "/tokens", { requiredParams: TransactionTokens.requiredParams })(
            data,
            auth,
        );
    }

    private _get?: DefinedRoute;
    get<T extends Metadata = Metadata>(
        storeId: string | null,
        id: string | null,
        data?: SendData<void> | null,
        auth?: AuthParams,
    ): Promise<ResponseTransactionToken<T>> {
        this._get = this._get ?? this._getRoute();
        return this._get(data, auth, { storeId, id });
    }

    private _list?: DefinedRoute;
    list<T extends Metadata = Metadata>(
        data?: SendData<TransactionTokenListParams> | null,
        auth?: AuthParams | null,
        storeId?: string,
    ): Promise<ResponseTransactionTokens<T>> {
        this._list = this._list ?? this.defineRoute(HTTPMethod.GET, "(/stores/:storeId)/tokens");
        return this._list(data, auth, { storeId });
    }

    private _update?: DefinedRoute;
    update<T extends Metadata = Metadata>(
        storeId: string | null,
        id: string | null,
        data?: SendData<TransactionTokenUpdateParams> | null,
        auth?: AuthParams,
    ): Promise<ResponseTransactionToken<T>> {
        this._update = this._update ?? this._updateRoute();
        return this._update(data, auth, { storeId, id });
    }

    private _renew?: DefinedRoute;
    renew<T extends Metadata = Metadata>(
        storeId: string,
        id: string,
        data: SendData<TransactionTokenRenewParams>,
        auth?: AuthParams,
    ): Promise<ResponseTransactionToken<T> & { previousId: string }> {
        this._renew = this._renew ?? this.defineRoute(HTTPMethod.POST, "(/stores/:storeId)/tokens/:id/renew");
        return this._renew(data, auth, { storeId, id });
    }

    private _delete?: DefinedRoute;
    delete(storeId: string | null, id: string | null, data?: SendData<void> | null, auth?: AuthParams): Promise<void> {
        this._delete = this._delete ?? this._deleteRoute();
        return this._delete(data, auth, { storeId, id });
    }

    private _confirm?: DefinedRoute;
    confirm(
        storeId: string,
        id: string,
        data: SendData<TransactionTokenConfirmParams>,
        auth?: AuthParams,
    ): Promise<void> {
        this._confirm = this._confirm ?? this.defineRoute(HTTPMethod.POST, "/stores/:storeId/tokens/:id/confirm");
        return this._confirm(data, auth, { storeId, id });
    }

    private _threeDsIssuerToken?: DefinedRoute;
    threeDsIssuerToken(storeId: string, id: string, auth?: AuthParams): Promise<TokenThreeDsIssuerToken> {
        this._threeDsIssuerToken =
            this._threeDsIssuerToken ??
            this.defineRoute(HTTPMethod.GET, "/stores/:storeId/tokens/:tokenId/three_ds/issuer_token", {
                ignoreKeysFormatting: ["payload"],
            });
        return this._threeDsIssuerToken(null, auth, { storeId, tokenId: id });
    }

    private _enableThreeDs?: DefinedRoute;
    enableThreeDs<T extends Metadata = Metadata>(
        storeId: string,
        id: string,
        auth?: AuthParams,
    ): Promise<ResponseTransactionToken<T>> {
        this._enableThreeDs =
            this._enableThreeDs ?? this.defineRoute(HTTPMethod.POST, "/stores/:storeId/tokens/:tokenId/three_ds");
        return this._enableThreeDs(null, auth, { storeId, tokenId: id });
    }

    private _disableThreeDs?: DefinedRoute;
    disableThreeDs<T extends Metadata = Metadata>(
        storeId: string,
        id: string,
        auth?: AuthParams,
    ): Promise<ResponseTransactionToken<T>> {
        this._disableThreeDs =
            this._disableThreeDs ?? this.defineRoute(HTTPMethod.DELETE, "/stores/:storeId/tokens/:tokenId/three_ds");
        return this._disableThreeDs(null, auth, { storeId, tokenId: id });
    }
}
