import{a as y,b as h,c as l}from"./chunk-ZJQBDGCB.js";var E=[{key:"{clientFirstName}",describe:"First name only \u2014 for the greeting"},{key:"{clientName}",describe:"Client or company name"},{key:"{invoiceNumber}",describe:"e.g. JFMB-2026-129"},{key:"{invoiceTitle}",describe:"What the invoice is for"},{key:"{total}",describe:"Invoice total"},{key:"{balance}",describe:"Still outstanding"},{key:"{amountPaid}",describe:"Already paid"},{key:"{issueDate}",describe:"Date issued"},{key:"{serviceDate}",describe:"When the work happened"},{key:"{dueDate}",describe:"Payment due date"},{key:"{daysOverdue}",describe:"Days past due (0 if not overdue)"},{key:"{paymentTerms}",describe:'e.g. "14 days"'},{key:"{invoiceLink}",describe:"Link to the live invoice page"},{key:"{businessName}",describe:"Your business name"}],k={subject:"Invoice {invoiceNumber} from {businessName}",body:`Hi {clientFirstName},

Thanks for your business. Your invoice {invoiceNumber} for {invoiceTitle} is attached as a PDF, and you can also view it online here:

{invoiceLink}

Total: {total}
Payment due: {dueDate}

Any questions, just reply to this email.

{businessName}`},D={subject:"Reminder: invoice {invoiceNumber} is due",body:`Hi {clientFirstName},

A quick reminder that invoice {invoiceNumber} for {invoiceTitle} has an outstanding balance of {balance}, which was due on {dueDate}.

{invoiceLink}

If you've already sent it, please ignore this \u2014 and thank you.

{businessName}`};function I(i){return i==="reminder"?D:k}function T(i,e){let o=d=>h(d,e.currency),a=(e.clientName??"").trim(),t={"{clientFirstName}":a?a.split(/\s+/)[0]:"there","{clientName}":a||"there","{invoiceNumber}":e.invoiceNumber??"","{invoiceTitle}":(e.invoiceTitle??"").trim()||"our work together","{total}":o(e.total),"{balance}":o(e.balance),"{amountPaid}":o(e.amountPaid),"{issueDate}":l(e.issueDate),"{serviceDate}":l(e.serviceDate),"{dueDate}":l(e.dueDate),"{daysOverdue}":String(Math.max(0,e.daysOverdue||0)),"{paymentTerms}":e.paymentTermsDays?`${e.paymentTermsDays} days`:"","{invoiceLink}":e.invoiceLink??"","{businessName}":e.businessName};return{subject:y(i.subject,t),body:y(i.body,t)}}var N={subject:"{invoiceCount} invoices from {businessName}",body:`Hi {clientFirstName},

Thanks for your business. Here are {invoiceCount} invoices totalling {total}, attached as PDFs:

{invoiceList}

Any questions, just reply to this email.

{businessName}`},f={subject:"Reminder: {invoiceCount} invoices, {balance} outstanding",body:`Hi {clientFirstName},

A quick reminder that {invoiceCount} invoices are still open, with {balance} outstanding in total:

{invoiceList}

If you have already sent payment, please ignore this, and thank you.

{businessName}`};function L(i){return i==="reminder"?f:N}function F(i,e){let o=n=>h(n,e.currency),a=(e.clientName??"").trim(),t=e.invoices,d=t.reduce((n,r)=>n+(r.total||0),0),m=t.reduce((n,r)=>n+(r.balance||0),0),c=t.map(n=>n.dueDate).filter(n=>!!n).sort(),s=c[0]??null,u=c.reduce((n,r)=>{let v=Math.floor((Date.now()-new Date(r).getTime())/864e5);return Math.max(n,v)},0),b=t.map(n=>{let r=[n.number??"Invoice",(n.title??"").trim()||null].filter(Boolean).join(", "),v=[o(n.balance>0&&n.balance<n.total?n.balance:n.total),n.dueDate?`due ${l(n.dueDate)}`:null].filter(Boolean).join(", ");return n.link?`${r}: ${v}
${n.link}`:`${r}: ${v}`}).join(`

`),p={"{clientFirstName}":a?a.split(/\s+/)[0]:"there","{clientName}":a||"there","{invoiceCount}":String(t.length),"{invoiceList}":b,"{total}":o(d),"{balance}":o(m),"{dueDate}":l(s),"{daysOverdue}":String(Math.max(0,u)),"{paymentTerms}":e.paymentTermsDays?`${e.paymentTermsDays} days`:"","{businessName}":e.businessName};return{subject:y(i.subject,p),body:y(i.body,p)}}function M(i,e,o,a){let t=encodeURIComponent,d=`mailto:${i.map(t).join(",")}`,m=u=>{let b=[`subject=${t(o)}`,`body=${t(u)}`];return e.length&&b.unshift(`cc=${e.map(t).join(",")}`),`${d}?${b.join("&")}`},c=m(a);if(c.length<=1900)return{url:c,truncated:!1};let s=a;for(;s.length>200&&m(s+`

\u2026`).length>1900;){let u=s.lastIndexOf(`

`);s=u>0?s.slice(0,u):s.slice(0,Math.floor(s.length*.8))}return c=m(s+`

\u2026`),{url:c,truncated:!0}}export{E as a,k as b,D as c,I as d,T as e,L as f,F as g,M as h};
