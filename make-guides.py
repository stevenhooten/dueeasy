CSS = """
:root{--teal:#0e7c7b;--teal-dark:#0a5e5d;--teal-deep:#063f3e;--ink:#12212b;--muted:#5c6f7d;
--line:#e2eaee;--bg:#f2f6f7;--card:#fff;--radius:20px;
--shadow:0 1px 2px rgba(10,40,40,.06)}
*{box-sizing:border-box}body{margin:0;font-family:ui-rounded,system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;background:var(--bg);color:var(--ink);line-height:1.65}
header{color:#fff;background:linear-gradient(135deg,#052e2d 0%,var(--teal-deep) 42%,var(--teal-dark) 78%,var(--teal-dark) 115%);padding:22px 18px 34px}
.wrap{max-width:820px;margin:0 auto;padding:0 18px}
.brandrow{display:flex;align-items:center;gap:12px;margin-bottom:26px}
.logo{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(145deg,#17a398,#0a5e5d);color:#fff;font-weight:800;font-size:21px}
.wordmark{font-size:20px;font-weight:800}
.brandrow a{color:#cfe8e4;text-decoration:none;margin-left:auto;font-size:14.5px;font-weight:600}
header h1{margin:0 0 12px;font-size:clamp(28px,5vw,40px);line-height:1.12;font-weight:800;letter-spacing:-1px}
header p{margin:0;color:#cfe8e4;font-size:17px;max-width:640px}
main{padding:26px 0 8px}
.card{background:var(--card);border-radius:var(--radius);box-shadow:var(--shadow);padding:24px 26px;margin:0 0 18px}
h2{margin:0 0 10px;font-size:21px;letter-spacing:-.3px}
h3{font-size:17px;font-weight:700;margin:18px 0 6px}
p{margin:0 0 12px}ul,ol{margin:0 0 12px;padding-left:22px}li{margin-bottom:7px}
table{border-collapse:collapse;width:100%;margin:6px 0 14px;font-size:15.5px}
th,td{border:1px solid var(--line);padding:9px 12px;text-align:left}
th{background:#eef6f9}
.cta{display:block;text-align:center;background:linear-gradient(180deg,#0b6e6d,var(--teal-dark));color:#fff;text-decoration:none;font-weight:700;font-size:17px;padding:16px 20px;border-radius:13px;min-height:54px;margin:4px 0 6px}
.small{color:var(--muted);font-size:14px}
footer{padding:10px 18px 38px;color:var(--muted);font-size:14px}
footer a{color:var(--teal-dark)}
strong{color:var(--ink)}
"""

def page(title, desc, h1, sub, body):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} | DueEasy</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://dueeasy.com/{SLUG}">
<meta property="og:title" content="{title} | DueEasy">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="https://dueeasy.com/{SLUG}">
<meta property="og:type" content="article">
<link rel="manifest" href="/manifest.webmanifest">
<style>{CSS}</style>
<script>window.__nocount=false;try{window.__nocount=localStorage.getItem("dueeasy-nocount")==="1";}catch(e){} if(window.__nocount){window.goatcounter={count:function(){}};}else{var _gc=document.createElement("script");_gc.async=true;_gc.src="count.js";_gc.setAttribute("data-goatcounter","https://dueeasy.goatcounter.com/count");document.head.appendChild(_gc);}</script>
</head>
<body>
<header><div class="wrap">
<div class="brandrow"><div class="logo">D</div><div class="wordmark">DueEasy</div><a href="https://dueeasy.com/">Back to the free checker</a></div>
<h1>{h1}</h1><p>{sub}</p>
</div></header>
<main><div class="wrap">
{body}
</div></main>
<footer><div class="wrap">DueEasy is a free educational tool, not legal or medical advice. Rules and deadlines vary by plan and state, so confirm details in your denial letter and plan documents. <a href="https://dueeasy.com/privacy.html">Privacy policy</a>: nothing you type is sent anywhere. We count visits anonymously, counts only, never content.</div></footer>

<div style="text-align:center;margin:28px 0 8px"><button type="button" onclick="shareGuide(this)" style="background:#fff;color:#0a5e5d;border:1.5px solid #679e98;border-radius:12px;padding:12px 22px;font-size:16px;font-weight:700;cursor:pointer">Share this guide</button>
<p style="font-size:13px;color:#5c6f7d">Know someone who needs this page? Send it to them.</p></div>
<script>
function shareGuide(btn){
  var data={title:document.title,text:document.title,url:location.href};
  if(navigator.share){navigator.share(data).catch(function(){});}
  else if(navigator.clipboard){navigator.clipboard.writeText(location.href).then(function(){var o=btn.textContent;btn.textContent='Link copied';setTimeout(function(){btn.textContent=o;},1800);});}
}
</script>
<script>if("serviceWorker" in navigator){navigator.serviceWorker.register("/sw.js").catch(function(){});}</script>
</body>
</html>"""

# ---------- Guide 1: appeal ----------
SLUG = "appeal-letter-guide.html"
body = """
<div class="card"><h2>The short version</h2>
<p>A denial is not the final word. It is the start of an appeal process with a deadline, and the deadline depends on your plan type. Find the date on your denial letter, count your window, and file in writing with records attached. A large share of denials are overturned when the treating provider's records go in with the appeal.</p>
<a class="cta" href="https://dueeasy.com/#appeal">Build your appeal letter and deadline, free</a>
<p class="small">The calculator uses your plan type and denial date. Nothing you type leaves your device.</p></div>

<div class="card"><h2>Appeal deadlines by plan type</h2>
<table>
<tr><th>Plan type</th><th>Time to appeal after the denial</th></tr>
<tr><td>Private or employer plan, and Marketplace plans</td><td><strong>180 days</strong></td></tr>
<tr><td>Medicare Advantage</td><td><strong>60 days</strong></td></tr>
<tr><td>Original Medicare</td><td><strong>120 days</strong></td></tr>
<tr><td>Medicaid</td><td><strong>60 days</strong>, and you can also request a state fair hearing</td></tr>
</table>
<p>Your denial letter states your exact deadline. Use the letter if it differs from this table.</p></div>

<div class="card"><h2>What to gather before you write</h2>
<ul>
<li>A copy of the denial letter</li>
<li>A letter from the treating doctor explaining why the care was needed, with dates and prior treatments tried</li>
<li>Office notes, test results, and records that support the service</li>
<li>The plan page or policy section that covers this type of care, if you have it</li>
<li>For a missing authorization denial: any record of the provider requesting authorization, and whether the care was urgent</li>
</ul></div>

<div class="card"><h2>How the appeal letter should read</h2>
<ol>
<li>Identify yourself, the member ID, the claim number, and the date of service.</li>
<li>State plainly that you are appealing the denial and name the reason the plan gave.</li>
<li>Answer that reason directly with facts and records, not frustration.</li>
<li>Ask the plan to identify the clinical criteria it applied and the reviewer who made the decision.</li>
<li>Close with a request for a full and fair review and a written decision.</li>
</ol>
<p>The free builder on DueEasy drafts this letter from your denial details and prints your exact deadline next to it.</p>
<a class="cta" href="https://dueeasy.com/#appeal">Start the appeal builder</a></div>

<div class="card"><h2>If the final appeal still says no</h2>
<p>Most plans owe you an <strong>independent external review</strong> after a final denial. You generally have <strong>4 months</strong> from the final denial to request it, an outside reviewer decides, and the decision binds the plan. The deadline calculator on DueEasy covers that date too, in the section called "If you hit a wall."</p></div>
"""
open(SLUG, "w").write(page(
 "How to Appeal a Denied Health Insurance Claim",
 "Appeal deadlines by plan type (180, 120, or 60 days), what records to gather, and how to structure the letter. Free builder with a plan specific deadline calculator.",
 "How to appeal a denied health insurance claim",
 "Deadlines, records, and the letter itself, in plain order.", body))
print("wrote", SLUG)

# ---------- Guide 2: assistance ----------
SLUG = "hospital-financial-assistance.html"
rows = ""
base, step = 15960, 5680
for n in range(1, 9):
    fpl = base + step * (n - 1)
    rows += f"<tr><td>{n}</td><td>${fpl:,}</td><td>${fpl*2:,}</td><td>${fpl*3:,}</td></tr>\n"
body = f"""
<div class="card"><h2>The short version</h2>
<p>Every nonprofit hospital must have a written financial assistance policy. Federal law requires the policy to exist, but it does not set one national income cutoff: each hospital sets its own. Many hospitals give free care at or below 200 percent of the federal poverty level and discounted care above that. You generally have <strong>240 days from the first bill</strong> to apply, and aggressive collections must pause while a complete application is being decided.</p>
<a class="cta" href="https://dueeasy.com/#assistance">Screen your household in one minute, free</a>
<p class="small">Enter a household size and income. The math runs in your browser and nothing is sent anywhere.</p></div>

<div class="card"><h2>2026 federal poverty guidelines, and what hospitals do with them</h2>
<table>
<tr><th>Household size</th><th>100% of poverty level</th><th>200% (free care is common here)</th><th>300% (discounts often reach here)</th></tr>
{rows}</table>
<p class="small">2026 HHS guidelines for the contiguous United States and DC. Alaska and Hawaii are higher. Add $5,680 per person above 8 for the 100 percent line.</p></div>

<div class="card"><h2>How to apply</h2>
<ol>
<li>Ask the billing office for the financial assistance application and the plain language summary of the policy. They have to provide both.</li>
<li>Apply even if you have insurance. Assistance can cover the part the plan left to you.</li>
<li>Send the complete application with income documents before the 240 day window closes, and keep copies.</li>
<li>While a complete application is pending, the hospital must pause extraordinary collection actions.</li>
<li>If you already paid and then qualify, many policies refund amounts above what you should have owed.</li>
</ol></div>

<div class="card"><h2>Worth knowing</h2>
<ul>
<li>A payment plan is not assistance. Ask for the assistance decision first, because a plan can bury a bill you never had to pay in full.</li>
<li>For profit hospitals are not covered by the federal rule, but many run their own charity programs. Ask anyway.</li>
<li>Free help exists: Dollar For presses hospitals on these applications, and the Patient Advocate Foundation can be reached at 1-800-532-5274.</li>
</ul>
<a class="cta" href="https://dueeasy.com/#assistance">Check your percentage of the poverty level</a></div>
"""
open(SLUG, "w").write(page(
 "Hospital Financial Assistance: Income Limits and How to Apply",
 "Nonprofit hospitals must offer financial assistance. See the 2026 income table at 200 and 300 percent of the poverty level, the 240 day application window, and how to apply.",
 "Hospital financial assistance, explained plainly",
 "The income table, the 240 day window, and the steps to apply.", body))
print("wrote", SLUG)

# ---------- Guide 3: GFE ----------
SLUG = "good-faith-estimate-dispute.html"
body = """
<div class="card"><h2>The short version</h2>
<p>If you are uninsured or paying for care yourself, the provider generally has to give you a Good Faith Estimate before scheduled care. If the final bill is <strong>$400 or more above that estimate</strong>, you can open a federal dispute within <strong>120 days of the first bill</strong>. The filing fee is $25, collections pause during the dispute, and if the decision lowers your bill, the fee is credited against what you owe.</p>
<a class="cta" href="https://dueeasy.com/#gfe">Check your estimate against your bill, free</a>
<p class="small">Enter the estimate, the bill, and the first bill date. The checker does the gap math and your deadline.</p></div>

<div class="card"><h2>Who can use this dispute</h2>
<ul>
<li>You were uninsured, or you chose not to use your insurance for this care (self pay).</li>
<li>You received a Good Faith Estimate for the service.</li>
<li>The billed amount is $400 or more above the estimate for that provider.</li>
</ul>
<p>If you used insurance, this specific dispute is not available. Your route is the bill versus EOB check and, for a denial, an appeal.</p></div>

<div class="card"><h2>The steps</h2>
<ol>
<li>Put the estimate and the itemized bill side by side, line by line, and find where the extra amount appeared.</li>
<li>Call the provider first. Billing errors get fixed on the phone more often than any other way, and a corrected bill ends the problem.</li>
<li>If the gap stands, open the patient provider dispute through CMS within 120 days of the first bill. The No Surprises Help Desk at <strong>1-800-985-3059</strong> will walk you through it.</li>
<li>Keep the original estimate. The dispute is decided against that document.</li>
</ol></div>

<div class="card"><h2>Two protections while you decide</h2>
<ul>
<li>Once the dispute is open, the provider must pause collections on the disputed amount.</li>
<li>The provider cannot move the bill to collections or threaten to while the dispute runs.</li>
</ul>
<a class="cta" href="https://dueeasy.com/#gfe">Run the estimate checker</a></div>
"""
open(SLUG, "w").write(page(
 "Good Faith Estimate Dispute: The $400 Rule and 120 Days to File",
 "Self pay or uninsured and billed $400 or more over your Good Faith Estimate? You can dispute it federally within 120 days. Here is who qualifies and how it works.",
 "When a bill beats your Good Faith Estimate by $400 or more",
 "Who qualifies, the deadline, and the steps, in order.", body))
print("wrote", SLUG)

# ---------- Guide 4: bill vs EOB ----------
SLUG = "bill-vs-eob.html"
body = """
<div class="card"><h2>The short version</h2>
<p>The bill from the provider and the Explanation of Benefits from your insurer are two views of the same charges, and they disagree more often than anyone admits. Before you pay anything, match them line by line. The number that matters is the patient responsibility on the EOB. If the bill asks for more than that, the bill is wrong until proven otherwise.</p>
<a class="cta" href="https://dueeasy.com/#matcher">Match your bill against your EOB, free</a>
<p class="small">Type the lines in. The matcher flags duplicates and does the totals math on your device.</p></div>

<div class="card"><h2>The four numbers on every EOB</h2>
<table>
<tr><th>EOB column</th><th>What it means</th></tr>
<tr><td>Billed amount</td><td>What the provider charged. A starting ask, not what anyone pays.</td></tr>
<tr><td>Allowed amount</td><td>The price your plan and the provider agreed on. Everything is based on this number.</td></tr>
<tr><td>Plan paid</td><td>What the insurer actually paid the provider.</td></tr>
<tr><td>You owe / patient responsibility</td><td>The only number the provider should be billing you.</td></tr>
</table></div>

<div class="card"><h2>What the matching usually finds</h2>
<ul>
<li><strong>Duplicate lines:</strong> the same code, same date, charged twice.</li>
<li><strong>Bill higher than the EOB:</strong> the provider billed your deductible or coinsurance at the full charged price instead of the allowed price.</li>
<li><strong>Charges the EOB does not show at all:</strong> a bill for a claim the insurer never received, or a second bill for a claim that was already paid.</li>
<li><strong>Simple addition errors</strong> in the bill total.</li>
</ul></div>

<div class="card"><h2>What to do with a gap</h2>
<ol>
<li>Call the provider billing office with both documents open and name the exact line that disagrees.</li>
<li>Ask them to rebill or correct the line and to hold the account while it is fixed.</li>
<li>Get the name of the person you spoke with and the date. Write it on the bill.</li>
<li>If the provider will not fix a clear error, the call script on DueEasy walks the conversation, including asking for an itemized bill with codes.</li>
</ol>
<a class="cta" href="https://dueeasy.com/#matcher">Start the matcher</a></div>
"""
open(SLUG, "w").write(page(
 "Bill vs. EOB: How to Match a Medical Bill to Your Insurance Statement",
 "The bill and the EOB disagree more often than you think. Learn the four EOB numbers, the errors matching finds, and what to say when the bill asks for too much.",
 "Your bill and your EOB should agree. Check before you pay.",
 "The four numbers that matter, and the errors the matching finds.", body))
print("wrote", SLUG)
