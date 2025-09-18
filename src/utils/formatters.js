/**
 * Formatter utility functions
 * This file contains helper functions for formatting data display
 */

/**
 * Format currency amount for display
 * @param {number} amount - Amount to format
 * @param {string} [currency='₦'] - Currency symbol
 * @param {number} [decimals=2] - Number of decimal places
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = "₦", decimals = 2) => {
  if (typeof amount !== "number" || isNaN(amount)) {
    return `${currency}0.00`;
  }

  return `${currency}${amount.toLocaleString("en-NG", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
};

/**
 * Format date for display
 * @param {string|Date} date - Date to format
 * @param {string} [format='short'] - Format type ('short', 'long', 'time')
 * @returns {string} Formatted date string
 */
export const formatDate = (date, format = "short") => {
  if (!date) return "";

  const dateObj = typeof date === "string" ? new Date(date) : date;

  if (isNaN(dateObj.getTime())) {
    return "Invalid Date";
  }

  const options = {
    short: {
      day: "numeric",
      month: "short",
      year: "numeric",
    },
    long: {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    },
    time: {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    },
  };

  return dateObj.toLocaleDateString("en-US", options[format] || options.short);
};

/**
 * Format percentage for display
 * @param {number} value - Value to format as percentage
 * @param {number} [decimals=0] - Number of decimal places
 * @returns {string} Formatted percentage string
 */
export const formatPercentage = (value, decimals = 0) => {
  if (typeof value !== "number" || isNaN(value)) {
    return "0%";
  }

  return `${value.toFixed(decimals)}%`;
};

/**
 * Format phone number for display
 * @param {string} phoneNumber - Phone number to format
 * @returns {string} Formatted phone number
 */
export const formatPhoneNumber = (phoneNumber) => {
  if (!phoneNumber) return "";

  // Remove all non-digit characters
  const cleaned = phoneNumber.replace(/\D/g, "");

  // Format as Nigerian phone number
  if (cleaned.length === 11 && cleaned.startsWith("0")) {
    return `+234 ${cleaned.slice(1, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(
      7
    )}`;
  }

  if (cleaned.length === 13 && cleaned.startsWith("234")) {
    return `+234 ${cleaned.slice(3, 6)} ${cleaned.slice(6, 9)} ${cleaned.slice(
      9
    )}`;
  }

  return phoneNumber; // Return original if format not recognized
};

/**
 * Format account number for display
 * @param {string} accountNumber - Account number to format
 * @returns {string} Formatted account number
 */
export const formatAccountNumber = (accountNumber) => {
  if (!accountNumber) return "";

  // Remove all non-digit characters
  const cleaned = accountNumber.replace(/\D/g, "");

  // Format as groups of 4 digits
  return cleaned.replace(/(\d{4})(?=\d)/g, "$1 ");
};

/**
 * Format large numbers with K, M, B suffixes
 * @param {number} num - Number to format
 * @param {number} [decimals=1] - Number of decimal places
 * @returns {string} Formatted number string
 */
export const formatLargeNumber = (num, decimals = 1) => {
  if (typeof num !== "number" || isNaN(num)) {
    return "0";
  }

  const absNum = Math.abs(num);
  const sign = num < 0 ? "-" : "";

  if (absNum >= 1e9) {
    return `${sign}${(absNum / 1e9).toFixed(decimals)}B`;
  }
  if (absNum >= 1e6) {
    return `${sign}${(absNum / 1e6).toFixed(decimals)}M`;
  }
  if (absNum >= 1e3) {
    return `${sign}${(absNum / 1e3).toFixed(decimals)}K`;
  }

  return num.toString();
};

/**
 * Format transaction type for display
 * @param {string} type - Transaction type
 * @returns {string} Formatted transaction type
 */
export const formatTransactionType = (type) => {
  const typeMap = {
    deposit: "Deposit",
    withdrawal: "Withdrawal",
    contribution: "Contribution",
    loan: "Loan",
    repayment: "Repayment",
    transfer: "Transfer",
    fee: "Fee",
  };

  return typeMap[type] || type;
};

/**
 * Format balance visibility (show dots instead of amount)
 * @param {boolean} isVisible - Whether balance should be visible
 * @param {number} amount - Amount to hide/show
 * @param {string} [currency='₦'] - Currency symbol
 * @returns {string} Formatted balance string
 */
export const formatBalanceVisibility = (isVisible, amount, currency = "₦") => {
  if (isVisible) {
    return formatCurrency(amount, currency);
  }
  return `${currency}••••••••`;
};

/**
 * Capitalize first letter of string
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
export const capitalizeFirst = (str) => {
  if (!str || typeof str !== "string") return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Format name for display (capitalize each word)
 * @param {string} name - Name to format
 * @returns {string} Formatted name
 */
export const formatName = (name) => {
  if (!name || typeof name !== "string") return "";
  return name
    .split(" ")
    .map((word) => capitalizeFirst(word))
    .join(" ");
};
