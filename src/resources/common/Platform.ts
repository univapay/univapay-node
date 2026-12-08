import {
    BankTransferConfiguration,
    CardBrandPercentFeesItem,
    InstallmentsConfiguration,
    SubscriptionsConfiguration,
    UserTransactionsConfiguration,
    ConvenienceConfigurationItem,
    SubscriptionPlanConfiguration,
    CustomerManagementConfiguration,
    Period,
    MfaType,
} from "./Configuration.js";
import { TransferScheduleItem } from "./TransferSchedule.js";
import { AmountWithCurrency, InvoiceChargeFee, WithCreatedOn } from "./types.js";

type CheckoutConfiguration = {
    ecEmail: { enabled: boolean };
    ecProducts: { enabled: boolean };
};

export interface PlatformUserDefaults {
    bankTransferConfiguration: BankTransferConfiguration;
    convenienceConfiguration: ConvenienceConfigurationItem;
    paymentErrorTranslationEnabled?: boolean;
    cardConfiguration: {
        allowDirectTokenCreation: boolean;
        threeDsRequired?: boolean;
        threeDsAddressRequired?: boolean;
        threeDsPhoneNumberRequired?: boolean;
        threeDsSkipEnabled?: boolean;
    };
    percentFee: number;
    transferSchedule: TransferScheduleItem;
    flatFees: AmountWithCurrency[];
    waitPeriod: string;
    cardBrandPercentFees: Partial<CardBrandPercentFeesItem>;
    minTransferPayout: AmountWithCurrency;
    installmentsConfiguration: Partial<InstallmentsConfiguration>;
    userTransactionsConfiguration?: UserTransactionsConfiguration;
    checkoutConfiguration: CheckoutConfiguration;
    subscriptionConfiguration: Partial<SubscriptionsConfiguration>;
    onlyDirectCurrency: boolean;
    platformCredentialsEnabled: boolean;
    taggedPlatformCredentialsEnabled: boolean;
    minRefundThreshold: number;
    subscriptionPlanConfiguration: SubscriptionPlanConfiguration;
    securityConfiguration?: {
        cardChargeCooldown?: string; // ISO8601 Duration (min. PT1S)
        subscriptionCooldown?: string; // ISO8601 Duration (min. PT1S)
        idempotentCardChargeCooldown?: string; // ISO8601 Duration (min. PT1S)
        idempotentSubscriptionCooldown?: string; // ISO8601 Duration (min. PT1S)
        restrictIpAfterFailedCharge?: {
            enabled: boolean;
            count: number;
            cooldown: string; // duration
        };
        limitRefundBySales: {
            enabled: boolean;
            period: Period;
            rollingWindow?: boolean;
        };
        multiFactorAuthType?: MfaType;
    };
    customerManagementConfiguration: CustomerManagementConfiguration;
}

export interface PlatformPaymentDefaults {
    cardsEnabled: boolean;
    qrScanEnabled: boolean;
    qrMerchantEnabled: boolean;
    prepaidEnabled: boolean;
    prepaidAuthorizationEnabled: boolean;
    debitEnabled: boolean;
    debitAuthorizationEnabled: boolean;
    convenienceEnabled: boolean;
    onlineEnabled: boolean;
    paidyEnabled: boolean;
    bankTransferEnabled: boolean;
    externalCardEnabled: boolean;
}

export interface PlatformItem extends WithCreatedOn {
    id: string;
    domain: string;
    name: string;
    ownerId?: string;
    invoiceChargeFee: InvoiceChargeFee[];
}

export interface PlatformConfiguration {
    adminEmailAddresses?: string[];
    country: string;
    currency: string;
    defaultLanguage: string;
    limitChargeByCardConfiguration?: {
        quantityOfCharges: number;
        durationWindow: string;
    };
    displayImages: {
        bannerUri?: string;
        faviconUri?: string;
        placeholderUri?: string;
        squareUri?: string;
    };
    foreignCardsEnabled: boolean;
    maximumChargeAmounts: AmountWithCurrency[];
    minimumChargeAmounts: AmountWithCurrency[];
    notifyUserTransactions: boolean;
    notifyUserOnFailedTransactions?: boolean;
    paymentDefaults: PlatformPaymentDefaults;
    recurringCardChargeCvvConfirmationThreshold?: AmountWithCurrency[];
    refundPercentLimit: number;
    supportedLanguages: string[];
    timeZone: string;
    userDefaults: PlatformUserDefaults;
}
