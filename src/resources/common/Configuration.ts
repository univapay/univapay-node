/**
 *  @internal
 *  @module Types
 */

import { RecursiveNull } from "../../common/types.js";
import { RecurringTokenPrivilege } from "../TransactionTokens.js";

import { CardBrand, ProcessingMode } from "./enums.js";
import { AmountWithCurrency } from "./types.js";

export enum TransferMatchAmount {
    MAXIMUM = "maximum",
    MINIMUM = "minimum",
    EXACT = "exact",
    DISABLED = "disabled",
}

export enum MfaType {
    EMAIL = "email",
    DISABLED = "disabled",
}

export enum CustomerRole {
    TRANSACTION_TOKEN_READ = "transaction_token_read",
    TRANSACTION_TOKEN_UPDATE = "transaction_token_update",
    TRANSACTION_TOKEN_CREATE = "transaction_token_create",
    TRANSACTION_TOKEN_DELETE = "transaction_token_delete",
    DISPLAY_PAYMENT_METHOD = "display_payment_method",
    DISPLAY_PAYMENT_METHOD_SWITCHING = "display_payment_method_switching",

    SUBSCRIPTION_READ = "subscription_read", // Also controls subscription page display on the management system
    SUBSCRIPTION_UPDATE_TOKEN = "subscription_update_token",
    SUBSCRIPTION_SUSPEND = "subscription_suspend", // Also controls resume functionality
    SUBSCRIPTION_DELETE = "subscription_delete",
}

export type CustomerManagementConfiguration = RecursiveNull<{
    enabled: boolean;
    defaultRoles: CustomerRole[];
    defaultMode: ProcessingMode;
}>;

export type PaymentTypeConfiguration = RecursiveNull<{
    enabled?: boolean;
}>;

export type CardBrandPercentFeesItem = {
    americanExpress?: number;
    dinersClub?: number;
    discover?: number;
    jcb?: number;
    maestro?: number;
    mastercard?: number;
    unionPay?: number;
    visa?: number;
};

export type CardConfigurationMonthlyLimit = AmountWithCurrency & { duration: string };

export enum DirectDebitTransferDateType {
    MIDDLE_OF_MONTH = "fourteen",
    END_OF_MONTH = "twenty_seven",
}

export type ExternalCardConfigurationItem = PaymentTypeConfiguration;

export type CardConfigurationItem = PaymentTypeConfiguration &
    RecursiveNull<{
        debitEnabled: boolean;
        debitAuthorizationEnabled: boolean;
        prepaidEnabled: boolean;
        prepaidAuthorizationEnabled: boolean;
        forbiddenCardBrands: CardBrand[];
        foreignCardsAllowed: boolean;
        failOnNewEmail: boolean | null;
        allowedCountriesByIp: string[] | null;
        cardLimit: RecursiveNull<CardConfigurationMonthlyLimit> | null;
        allowEmptyCvv: boolean;
        onlyDirectCurrency: boolean;
        allowDirectTokenCreation: boolean;
        threeDsAddressRequired?: boolean;
        threeDsPhoneNumberRequired?: boolean;
        threeDsRequired?: boolean;
        threeDsSkipEnabled?: boolean;
    }>;

export type QRScanConfigurationItem = PaymentTypeConfiguration &
    RecursiveNull<{
        forbiddenQrScanGateways: string[];
    }>;

export type QRMerchantConfigurationItem = PaymentTypeConfiguration;

export type ConvenienceConfigurationItem = PaymentTypeConfiguration &
    RecursiveNull<{
        expiration: string;
        /**
         * Ensure that the charge expires when the merchant "expects" it to expire.
         */
        expirationTimeShift: {
            enabled: boolean;

            /**
             * Time with Time Zone.
             * HH:mm:ss.SSSZ  (e.g: 09:00:00.000+09:00)
             */
            value: string;
        };
    }>;

export type OnlineConfigurationItem = PaymentTypeConfiguration;

export type PaidyConfigurationItem = PaymentTypeConfiguration;

export type BankTransferConfiguration = PaymentTypeConfiguration &
    RecursiveNull<{
        matchAmount: TransferMatchAmount;
        expiration: string;
        /**
         * Ensure that the charge expires when the merchant "expects" it to expire.
         */
        expirationTimeShift: {
            enabled: boolean;

            /**
             * Time with Time Zone.
             * HH:mm:ss.SSSZ  (e.g: 09:00:00.000+09:00)
             */
            value: string;
        };

        /**
         * Number of accounts left before fetching more accounts
         */
        virtualBankAccountsThreshold: number;

        /**
         * How many accounts to fetch
         */
        virtualBankAccountsFetchCount: number;

        /**
         * Period (e.g P1DT9H)  How long to extend a charge expiration by default
         */
        defaultExtensionPeriod: string;

        /**
         * Period (e.g P1DT9H) Maximum period a charge can be extended for, when using a custom period
         */
        maximumExtensionPeriod: string;

        /**
         * Boolean when a charge should be auto-extended after expiration
         */
        automaticExtensionEnabled: boolean;

        /**
         * Boolean when a reminder email should be sent
         */
        remindNotificationEnabled: boolean;

        /**
         * Period (e.g P1DT9H) How long before the charge expiry to send to the customer the charge expiry reminder email template. If none, no reminder is sent
         */
        remindNotificationPeriod: string;

        /**
         * Boolean when a charge request should be notified
         */
        chargeRequestNotificationEnabled: boolean;

        /**
         * Boolean when a deposit reception should be notified
         */
        depositReceivedNotificationEnabled: boolean;

        /**
         * Boolean when a deposit bellow the transaction value should be notified
         */
        depositInsufficientNotificationEnabled: boolean;

        /**
         * Boolean when a deposit exceeding the transaction value should be notified
         */
        depositExceededNotificationEnabled: boolean;

        /**
         * Boolean when a charge extension should be notified
         */
        extensionNotificationEnabled: boolean;

        /**
         * Boolean when a charge expiration should be notified
         */
        chargeExpiredNotificationEnabled?: boolean;

        /**
         * Boolean when a charge cancel should be notified
         */
        chargeRequestCanceledNotificationEnabled?: boolean;
    }>;

export type DirectDebitConfiguration = PaymentTypeConfiguration &
    RecursiveNull<{
        legacyId?: string;
        debitDate?: DirectDebitTransferDateType;
        consignorCode?: string;
        classifier?: string;
        signature?: string;
    }>;

export type InstallmentsConfiguration = RecursiveNull<{
    enabled?: boolean;
    minChargeAmount?: AmountWithCurrency;
    maxPayoutPeriod?: string;
    failedCyclesToCancel?: number;
    onlyWithProcessor?: boolean;
    cardProcessor?: { fixedCycle: boolean; revolving: boolean } | null;
}>;

export type InstallmentsConfigurationItem = PaymentTypeConfiguration & InstallmentsConfiguration;

export type SubscriptionPlanConfiguration = RecursiveNull<{
    enabled: boolean | null;
    fixedCycle: boolean | null;
    fixedCycleAmount: boolean | null;
    supportedPaymentTypes: boolean | null;
    minChargeAmount: {
        amount: number;
        amountFormatted?: string;
        currency: string;
    };

    /**
     * Period e.g: P1Y
     */
    maxPayoutPeriod: string | null;
}>;

export type SecurityConfiguration = RecursiveNull<{
    inspectSuspiciousLoginAfter?: string;
    limitChargeByCardConfiguration?: {
        quantityOfCharges: number;
        durationWindow: string;
    };
    refundPercentLimit?: number;
    minRefundThreshold?: number;
    cardChargeCooldown?: string; // ISO8601 Duration (min. PT1S)
    subscriptionCooldown?: string; // ISO8601 Duration (min. PT1S)
    idempotentCardChargeCooldown?: string; // ISO8601 Duration (min. PT1S)
    idempotentSubscriptionCooldown?: string; // ISO8601 Duration (min. PT1S)
    restrictIpAfterFailedCharge?: {
        enabled: boolean;
        count: number;
        cooldown: string; // duration
    };
    limitRefundBySales?: {
        enabled: boolean;
        period?: Period;
        rollingWindow?: boolean;
    };
    multiFactorAuthType?: MfaType;
}>;

export type UserTransactionsConfiguration = RecursiveNull<{
    enabled?: boolean;
    notifyCustomer?: boolean;
    notifyOnTest?: boolean;
    notifyUserOnFailedTransaction?: boolean;
    notifyCustomerOnFailedTransaction?: boolean;
    notifyOnRecurringTokenCreation?: boolean;
    notifyOnRecurringTokenCreationWithThreeDs?: boolean;
    notifyOnWebhookFailure?: boolean;
    notifyOnWebhookDisabled?: boolean;
    notifyUserOnFailedTransactions?: boolean;
    notifyCustomerOnFailedTransactions?: boolean;
    notifyUserOnConvenienceInstructions?: boolean;
    notifyOnSubscriptions?: boolean;
    notifyOnRecurringTokenCvvFailed?: boolean;
    notifyOnAuthorizations?: boolean;
    notifyOnChargebacks?: boolean;
    notifyOnCvvAuthorizations?: boolean;
    notifyOnCancels?: boolean;
    notifyOnConvenienceExpiry?: boolean;

    notifyOnDirectDebitMailingDeadline?: boolean;
    notifyOnDirectDebitUploadDeadline?: boolean;
    notifyOnDirectDebitTransferResult?: boolean;

    /**
     * Boolean when the customer management system link (`${customer_refer_link}` parameter) should be shown on the subscription templates
     */
    customerReferLinkEnabled?: boolean;
}>;

export type RecurringTokenConfiguration = RecursiveNull<{
    recurringType?: RecurringTokenPrivilege;
    chargeWaitPeriod?: string;
    cardChargeCvvConfirmation?: {
        enabled?: boolean;
        threshold?: AmountWithCurrency[];
    };
}>;

export type SubscriptionsConfiguration = RecursiveNull<{
    enabled?: boolean;
    failedChargesToCancel: number;
    suspendOnCancel: boolean;
    allowMerchantAmountPatch?: boolean;
    allowMerchantDueDatePatch?: boolean;
}>;

export type DescriptorProvidedConfiguration = RecursiveNull<{
    name: string;
    phoneNumber: string;
}>;

export type CheckoutConfiguration = RecursiveNull<{
    ecEmail: { enabled?: boolean };
    ecProducts: { enabled?: boolean };
}>;

export enum Period {
    DAILY = "daily",
    WEEKLY = "weekly",
    BIWEEKLY = "biweekly",
    MONTHLY = "monthly",
    BIMONTHLY = "bimonthly",
    QUARTERLY = "quarterly",
    SEMIANNUALLY = "semiannually",
    ANNUALLY = "annually",
}

export type ConfigurationItem = RecursiveNull<{
    bankTransferConfiguration: BankTransferConfiguration;
    cardBrandPercentFees: CardBrandPercentFeesItem;
    cardConfiguration: CardConfigurationItem;
    externalCardConfiguration?: ExternalCardConfigurationItem;
    directDebitConfiguration?: DirectDebitConfiguration;
    convenienceConfiguration: ConvenienceConfigurationItem;
    onlineConfiguration: OnlineConfigurationItem;
    paidyConfiguration: PaidyConfigurationItem;
    paymentErrorTranslationEnabled?: boolean;
    country: string;
    displayTimeZone: string;
    flatFees: AmountWithCurrency[];
    installmentsConfiguration: InstallmentsConfigurationItem;
    language: string;
    logoUrl?: string;
    minimumChargeAmounts: AmountWithCurrency[];
    maximumChargeAmounts: AmountWithCurrency[];
    minTransferPayout?: AmountWithCurrency;
    percentFee: number;
    qrScanConfiguration: QRScanConfigurationItem;
    qrMerchantConfiguration: QRMerchantConfigurationItem;
    recurringTokenConfiguration: RecurringTokenConfiguration;
    securityConfiguration: SecurityConfiguration;
    subscriptionConfiguration: SubscriptionsConfiguration;
    subscriptionPlanConfiguration?: SubscriptionPlanConfiguration;
    userTransactionsConfiguration?: UserTransactionsConfiguration;
    checkoutConfiguration: CheckoutConfiguration;
    descriptorProvidedConfiguration?: DescriptorProvidedConfiguration;
    customerManagementConfiguration?: CustomerManagementConfiguration;
    platformCredentialsEnabled?: boolean;
    taggedPlatformCredentialsEnabled?: boolean;
    foreignCardsEnabled?: boolean;
}>;

export type ConfigurationParams = RecursiveNull<{
    logoUrl?: string;
    paymentErrorTranslationEnabled?: boolean;

    bankTransferConfiguration?: Partial<BankTransferConfiguration>;
    cardConfiguration?: Partial<CardConfigurationItem>;
    externalCardConfiguration?: Partial<ExternalCardConfigurationItem>;
    directDebitConfiguration?: Partial<DirectDebitConfiguration>;
    checkoutConfiguration?: Partial<CheckoutConfiguration>;
    convenienceConfiguration?: Partial<ConvenienceConfigurationItem>;
    descriptorProvidedConfiguration?: Partial<DescriptorProvidedConfiguration>;
    installmentsConfiguration?: Partial<InstallmentsConfigurationItem>;
    onlineConfiguration?: Partial<OnlineConfigurationItem>;
    paidyConfiguration?: Partial<PaidyConfigurationItem>;
    qrScanConfiguration?: Partial<QRScanConfigurationItem>;
    qrMerchantConfiguration?: Partial<QRMerchantConfigurationItem>;
    recurringTokenConfiguration?: Partial<RecurringTokenConfiguration>;
    subscriptionConfiguration?: Partial<SubscriptionsConfiguration>;
    subscriptionPlanConfiguration?: SubscriptionPlanConfiguration;
    securityConfiguration?: Partial<SecurityConfiguration>;
    customerManagementConfiguration?: Partial<CustomerManagementConfiguration>;
}>;

export type ConfigurationCreateParams = ConfigurationParams;
export type ConfigurationUpdateParams = ConfigurationParams;
