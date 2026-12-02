export const fx = Object.freeze({
 date:'2026-12-01',
 source:'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html',
 rates:Object.freeze({INR:100.8933,USD:1.0907,EUR:1,GBP:0.83543,CAD:1.555,AUD:1.6403,SGD:1.4085})
});
export const currencyOptions = Object.freeze({INR:'Indian rupee',USD:'US dollar',EUR:'Euro',GBP:'British pound',CAD:'Canadian dollar',AUD:'Australian dollar',SGD:'Singapore dollar'});
export function priceLabel(inr, code='INR'){
 const currency=Object.hasOwn(fx.rates,code)?code:'INR';
 const value=Math.round(inr*fx.rates[currency]/fx.rates.INR);
 return new Intl.NumberFormat(currency==='INR'?'en-IN':'en',{style:'currency',currency,currencyDisplay:'symbol',maximumFractionDigits:0}).format(value);
}
export function savedCurrency(){
 try {
   const code=localStorage.getItem('dyvona.pricing.currency');
   return Object.hasOwn(currencyOptions,code)?code:'INR';
 } catch { return 'INR'; }
}
export const pricing=[
 {name:'Launch website',text:'A focused first site for a business, idea, or launch.',levels:[
  ['Essential',9999,'One responsive page, key sections, contact links, basic technical SEO.'],
  ['Expanded',14999,'A longer launch page with a custom enquiry form and richer content sections.'],
  ['Advanced',24999,'A custom campaign page with a scoped integration and conversion tracking setup.']
 ]},
 {name:'Business website',text:'A multi-page site for presenting your services and getting enquiries.',levels:[
  ['Essential',19999,'Up to five pages, service layouts, and an enquiry form.'],
  ['Expanded',34999,'Up to ten pages, editable content, and a fuller enquiry journey.'],
  ['Advanced',59999,'A larger content structure with a scoped CRM or scheduling integration.']
 ]},
 {name:'Web app or MVP',text:'Working software for a product idea or a team workflow.',levels:[
  ['Essential',39999,'One core workflow, a basic dashboard, and a scoped data model.'],
  ['Expanded',74999,'Accounts and roles, several linked workflows, and a scoped integration.'],
  ['Advanced',129999,'Multi-role software with deeper automation, reporting or API integration.']
 ]}
];
