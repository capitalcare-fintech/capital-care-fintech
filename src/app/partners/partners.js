
import {
  hdfcErgoLogo,
  heroFinCorpLogo,
  iciciBankLogo,
  iciciLombardLogo,
  idfcBankLogo,
  induslndBankLogo,
  licLogo,
  ltLogo,
  piramalLogo,
  poonawallaLogo,
  relianceGeneralLogo,
  smfgLogo,
  starHealthLogo,
  tataCapitalLogo,
  universalSompoLogo,
  magmaIsuranceLogo,
  orientalInsuranceLogo,
  niva_bupaLogo,
  finnableLogo,
  incredLogo,
  ujjvanBankLogo,
  werizeLogo,
} from "@/assets/partners";

import adityaBirlaLogo from "@/assets/partners/adityaBirlaLogo.png";

const adityaBirlaPartner = {
  name: "Aditya Birla",
  logo: adityaBirlaLogo,
};

const hdfcErgoPartner = {
  name: "HDFC ERGO General Insurance",
  logo: hdfcErgoLogo,
};

const heroFinCorpPartner = {
  name: "Hero FinCorp",
  logo: heroFinCorpLogo,
};

const iciciBankPartner = {
  name: "ICICI Bank",
  logo: iciciBankLogo,
};

const iciciLombardPartner = {
  name: "ICICI Lombard General Insurance",
  logo: iciciLombardLogo,
};

const idfcFirstBankPartner = {
  name: "IDFC FIRST Bank",
  logo: idfcBankLogo,
};

const indusIndBankPartner = {
  name: "IndusInd Bank",
  logo: induslndBankLogo,
};

const licPartner = {
  name: "Life Insurance Corporation of India",
  logo: licLogo,
};

const ltTechnologyServicesPartner = {
  name: "L&T Technology Services",
  logo: ltLogo,
};

const piramalFinancePartner = {
  name: "Piramal Finance",
  logo: piramalLogo,
};

const poonawallaFincorpPartner = {
  name: "Poonawalla Fincorp",
  logo: poonawallaLogo,
};

const relianceGeneralInsurancePartner = {
  name: "Reliance General Insurance",
  logo: relianceGeneralLogo,
};

const smfgIndiaCreditPartner = {
  name: "SMFG India Credit",
  logo: smfgLogo,
};

const starHealthPartner = {
  name: "Star Health Insurance",
  logo: starHealthLogo,
};

const tataCapitalPartner = {
  name: "Tata Capital",
  logo: tataCapitalLogo,
};

const universalSompoPartner = {
  name: "Universal Sompo General Insurance",
  logo: universalSompoLogo,
};

const magmaInsurance = {
  name: "Magma Insurance",
  logo: magmaIsuranceLogo,
};

const nivaBupa = {
  name: "Niva bupa",
  logo: niva_bupaLogo,
};

const orientalInsurance = {
  name: "Oriental Insurance",
  logo: orientalInsuranceLogo,
};

const finnablePartner = {
  name: "Finnable",
  logo: finnableLogo,
};

const incredPartner = {
  name: "Incred",
  logo: incredLogo,
};

const ujjvanBankPartner = {
  name: "Ujjivan Small Finance Bank",
  logo: ujjvanBankLogo,
};

const werizePartner = {
  name: "Werize",
  logo: werizeLogo,
};

export const loanPartners = [
  heroFinCorpPartner,
  iciciBankPartner,
  idfcFirstBankPartner,
  indusIndBankPartner,
  ltTechnologyServicesPartner,
  piramalFinancePartner,
  poonawallaFincorpPartner,
  smfgIndiaCreditPartner,
  finnablePartner,
  incredPartner,
  ujjvanBankPartner,
  werizePartner,
  tataCapitalPartner,
];

export const insurancePartners = [
  hdfcErgoPartner,
  iciciLombardPartner,
  licPartner,
  relianceGeneralInsurancePartner,
  starHealthPartner,
  universalSompoPartner,
  magmaInsurance,
  orientalInsurance,
  nivaBupa,
  adityaBirlaPartner,
];

export const partners = [...loanPartners, ...insurancePartners];

export const homeLoanPartners = loanPartners;
export const homeInsurancePartners = insurancePartners;
// Backwards-compatible export (homepage now renders the two split lists above).
export const homePartners = loanPartners;
