/* sales report: styles, form and words (used by sales.js) */
window.cosmoSalesUI={css:`
header .sw{margin-top:14px;display:block}
.sw .seg{display:grid;background:#ffffff1f}
.sw .seg button{color:#dfe4e1;min-height:42px;font-size:15px}
.sw .seg button[aria-pressed=true]{background:var(--acc);color:#0b3b22}
.sbox{width:100%;border:0;background:var(--bg);border-radius:10px;padding:0 8px;height:44px;font-size:16px;font-weight:600;text-align:center;outline:0}
.sbox:focus{outline:2px solid var(--ink)}
.sbox::placeholder{color:var(--mut);font-weight:400;opacity:.75}
.sbox:disabled{opacity:1;color:var(--ink);-webkit-text-fill-color:currentColor;border:1px dashed var(--line)}
.sbox.ai{background:var(--warnbg);box-shadow:inset 0 0 0 1.5px var(--warn)}
textarea.sbox{height:auto;min-height:76px;padding:10px 12px;text-align:start;font-weight:400;resize:vertical;color:inherit;font-family:inherit}
.sr{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(0,1fr) 36px;gap:6px;align-items:center;padding:7px 0;border-top:1px solid var(--line)}
.sr.top{border:0;padding:0 0 4px;font-size:12px;color:var(--mut);text-align:center}
.sr b{font-size:14px;direction:ltr;text-align:start}
html[dir=rtl] .sr b{text-align:right}
.sr b small{display:block;font-size:12px;font-weight:600}
.sr .mo{border:0;background:transparent;color:var(--mut);height:44px;font-size:20px;padding:0}
.sr .ex{grid-column:1/-1;display:grid;grid-template-columns:110px minmax(0,1fr);gap:6px}
.ex[hidden]{display:none}
.ex label,.sg2 label{font-size:12px;color:var(--mut)}
.sg2{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
.sg2.two{grid-template-columns:1fr 1fr}
.sl{display:block;font-size:13px;color:var(--mut);margin:12px 0 4px}
.rc{border:1px solid var(--line);border-radius:14px;padding:12px;margin-top:10px}
.rc .top{display:flex;gap:10px;align-items:center}
.rc .top>div{flex:1}.rc .top b{font-size:15px;display:block}
.rc .pic{width:58px;height:74px;border-radius:10px;border:1px solid var(--line);background:#fff;padding:0;overflow:hidden;flex:none}
.rc .pic img{width:100%;height:100%;object-fit:cover;display:block}
.rc .rm{border:0;background:transparent;color:var(--bad);font-size:13px;min-height:44px}
.rc .lk{border:0;background:transparent;color:var(--mut);text-decoration:underline;font-size:13px;min-height:36px;padding:0;margin-inline-end:12px}
.wn{margin:8px 0 0;padding:8px 10px;border-radius:10px;background:var(--warnbg);color:var(--warn);font-size:13px;font-weight:600}
.wn:empty,.okb[hidden]{display:none}
.okb{width:100%;min-height:46px;margin-top:10px;border-radius:12px;border:0;background:var(--ok);color:var(--card);font-weight:700;font-size:15px}
.sbtn{display:grid;grid-template-columns:1.6fr 1fr;gap:8px;margin-top:12px}
.sbtn[hidden]{display:none}
.sbtn button{min-height:50px;border-radius:12px;border:1.5px dashed var(--ink);background:transparent;font-weight:700;font-size:15px}
.dt3{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) minmax(0,1fr);gap:6px;align-items:center;padding:6px 0;border-top:1px solid var(--line);font-size:14px}
.ck{display:flex;align-items:center;gap:10px;font-weight:600;min-height:44px}.ck input{width:22px;height:22px}
.qw{overflow-x:auto;direction:ltr}.qw table{min-width:540px}.qw th,.qw td{padding:4px 3px;text-align:center;font-size:12px}.qw td:first-child{text-align:left;font-weight:600;white-space:nowrap}
.pgs{display:grid;gap:10px;margin:6px 0 4px}.pgs canvas{width:100%;height:auto;border:1px solid var(--line);border-radius:8px;display:block}
`,
form:`<main id="vSales" hidden>
<div class="meta">
<div><label for="sBranch" data-i="branch"></label><input id="sBranch" data-k="branch" data-ph="branchPh" maxlength="30"></div>
<div><label for="sCashier" data-i="cashier"></label><input id="sCashier" data-k="cashier" data-ph="namePh" maxlength="40" autocomplete="off"></div>
<div><label for="sDate" data-i="sDateL"></label><input id="sDate" data-k="date" type="date"></div>
<div><label for="sShift" data-i="shift"></label><select id="sShift" data-k="shift"><option value="" data-i="sPick"></option><option value="MORNING" data-i="am"></option><option value="NIGHT" data-i="night"></option></select></div>
</div>
<div class="wn" id="sOld"></div>

<section class="card">
<div class="step"><i>1</i><h2 data-i="sS1"></h2><small data-i="sS1h"></small></div>
<div class="sbtn" id="sAiBox" hidden style="margin:0 0 12px"><button type="button" id="sRead" data-i="sReadB"></button><button type="button" id="sReadG" data-i="sFromG"></button></div>
<div class="sr top"><span></span><span data-i="sSales"></span><span data-i="sRecv"></span><span></span></div>
<div id="sPm"></div>
<div class="total"><span data-i="sTot"></span><b class="num" id="sTS">0.00</b></div>
<div class="total"><span data-i="sTotR"></span><b class="num" id="sTR">0.00</b></div>
<div class="total"><span data-i="diffH"></span><b class="num" id="sTD">0.00</b></div>
<p class="muted" data-i="sAuto"></p>
</section>

<section class="card">
<div class="step"><i>2</i><h2 data-i="sS2"></h2><small data-i="sS2h"></small></div>
<div id="sRecs"></div>
<div class="sbtn"><button type="button" id="sAdd" data-i="sAddB"></button><button type="button" id="sAddG" data-i="sFromG"></button></div>
<div class="total"><span data-i="sCardTot"></span><b class="num" id="sRT">0.00</b></div>
<input type="file" id="sCam" accept="image/*" capture="environment" hidden>
<input type="file" id="sGal" accept="image/*" multiple hidden>
</section>

<section class="card">
<div class="step"><i>3</i><h2 data-i="sS3"></h2></div>
<div class="sg2">
<label><span data-i="sBar"></span><input class="sbox" type="number" inputmode="numeric" min="0" data-k="bar"></label>
<label><span data-i="sKit"></span><input class="sbox" type="number" inputmode="numeric" min="0" data-k="kitchen"></label>
<label><span data-i="sOrd"></span><input class="sbox" type="number" inputmode="numeric" min="0" data-k="orders"></label>
</div>
<details style="margin-top:12px"><summary data-i="sDisc"></summary>
<div class="dt3" style="border:0;font-size:12px;color:var(--mut);text-align:center"><span></span><span data-i="sCnt"></span><span data-i="sAmt"></span></div>
<div id="sDc"></div></details>
<details style="margin-top:12px"><summary data-i="sNotes"></summary>
<label class="sl" for="sN1" data-i="sCashBr"></label><textarea class="sbox" id="sN1" data-k="cashBr" maxlength="400"></textarea>
<label class="sl" for="sN2" data-i="sStaffBr"></label><textarea class="sbox" id="sN2" data-k="staffBr" maxlength="400"></textarea>
<label class="sl" for="sN3" data-i="sGenBr"></label><textarea class="sbox" id="sN3" data-k="genBr" maxlength="600"></textarea>
<label class="sl" for="sMg" data-i="sMgr"></label><input class="sbox" id="sMg" data-k="manager" maxlength="40">
</details>
</section>

<section class="card">
<div class="step"><i>4</i><h2>AMAZONAS</h2></div>
<label class="ck"><input type="checkbox" id="sNo"><span data-i="sNoL"></span></label>
<div id="sAz" hidden>
<div class="sg2" id="sAzA"></div>
<label class="sl" data-i="sQty"></label>
<div class="qw" id="sAzQ"></div>
<label class="sl" for="sN4" data-i="sAzBr"></label><textarea class="sbox" id="sN4" data-k="azBr" maxlength="600"></textarea>
</div>
</section>
<div class="credit">COSMO Sales Report · Created by <b>MO.Atif</b></div>
</main>

<div class="bar" id="barS" hidden><main>
<button class="pri" id="sDone" type="button" data-i="sExport"></button>
<button id="sNew" type="button" data-i="sNewB"></button>
</main></div>`,
preview:`<div class="ov" id="ovS" role="dialog" aria-modal="true" aria-labelledby="sPT">
<div class="sh">
<div class="grab"></div>
<h3 id="sPT" data-i="sPrev"></h3>
<p id="sPN" class="num"></p>
<div class="pgs" id="sPg"></div>
<button class="x" id="sShare" type="button" style="background:var(--ink);color:var(--card);border:0;position:sticky;bottom:0" data-i="sShareB"></button>
<button class="x" id="sPX" type="button" data-i="sEdit"></button>
</div>
</div>`,
ar:{tabCash:'جرد الكاش',tabSales:'تقرير المبيعات',sSub:'تعبئة الشيت وتصدير PDF',sDateL:'تاريخ الشيفت',sPick:'اختار الوردية',sS1:'المبيعات',sS1h:'من فوديكس',sSales:'المبيعات',sRecv:'المستلم',sTot:'صافي المبيعات',sTotR:'إجمالي المستلم',
sReadB:'صوّر واملا الأرقام لوحدها',sFromG:'من المعرض',sReading:'بيقرأ الأرقام…',sReadOk:'الأرقام اتملت. راجع الخانات الصفرا',sReadFail:'ماقدرش يقرأ الصورة. اكتب الأرقام بإيدك أو صوّر تاني',sCheck:'راجع الأرقام الصفرا على الورقة وصلّح أي غلطة.',sOk:'راجعتها، الأرقام صح ✓',
sAuto:'المستلم للتطبيقات بينزل زي المبيعات، غيّره لو مختلف. الكاش اكتبه بعد العد، والشبكة بتتجمع من الروكنسيل تحت. زرار ⋯ فيه المرتجع والسبب.',sRet:'المرتجع',sReason:'السبب',
sS2:'الروكنسيل',sS2h:'ورقة لكل ماكينة',sAddB:'+ تصوير روكنسيل',sCardTot:'إجمالي الشبكة',sRecN:'روكنسيل',sRe:'تصوير تاني',sAgain:'اقرأ الأرقام',sRemove:'حذف',sMore:'كروت تانية',sPrinted:'الإجمالي المطبوع على الورقة',sSum:'المجموع',
sBadSum:'المجموع مش مساوي للإجمالي المطبوع. الفرق: ',sDup:'نفس أرقام روكنسيل تاني، اتأكد إنها مش متكررة',
sS3:'الموظفين والطلبات',sBar:'البار',sKit:'المطبخ',sOrd:'عدد الطلبات',sDisc:'الخصومات (Discount)',sCnt:'العدد',sAmt:'المبلغ',sNotes:'التفاصيل والملاحظات',sCashBr:'تفاصيل المدفوع كاش',sStaffBr:'تفاصيل Staff Credit',sGenBr:'Breakdown (شيت كوزمو)',sMgr:'المدير',
sNoL:'مفيش مبيعات أمازوناس (NO SALES)',sQty:'الكميات المباعة',sAzBr:'تفاصيل أمازوناس',sExport:'تجهيز الـ PDF',sNewB:'تقرير جديد',sPrev:'راجع التقرير قبل الإرسال',sShareB:'مشاركة / حفظ PDF',sEdit:'رجوع للتعديل',
sNeed:'لسه ناقص: ',sNeedNum:'أرقام المبيعات',sNeedRec:'صورة الروكنسيل (فيه مبيعات شبكة)',sNeedAmt:'أرقام روكنسيل ',sNeedPic:'صورة روكنسيل ',sNeedOk:'مراجعة روكنسيل ',sNeedOkS:'مراجعة أرقام المبيعات الصفرا',sWait:'استنى لما يخلص قراءة الصورة',sWarnT:'راجع قبل ما تكمل:',sWarnGo:'تكمل وتطلع الـ PDF؟',sWCash:'الكاش المستلم مش مكتوب',sWDiff:'فرق من غير سبب في ',
sOldT:'التقرير ده طلع PDF قبل كده. لو بتبدأ شيفت جديد، دوس "تقرير جديد".',sNewAsk:'تمسح التقرير الحالي وتبدأ جديد؟',sDelAsk:'تحذف الروكنسيل ده؟'},
en:{tabCash:'Cash Count',tabSales:'Sales Report',sSub:'Fill the sheet and export a PDF',sDateL:'Shift date',sPick:'Choose shift',sS1:'Sales',sS1h:'From Foodics',sSales:'Sales',sRecv:'Received',sTot:'Net sales',sTotR:'Total received',
sReadB:'Scan to fill the numbers',sFromG:'From gallery',sReading:'Reading the numbers…',sReadOk:'Numbers filled in. Check the yellow boxes',sReadFail:'Could not read the photo. Type the numbers or scan again',sCheck:'Check the yellow numbers against the paper and fix any mistake.',sOk:'Checked, numbers are right ✓',
sAuto:'Received for the apps follows sales; change it if different. Enter cash after counting it. Card adds up from the reconciliations below. ⋯ opens return and reason.',sRet:'Return',sReason:'Reason',
sS2:'Reconciliation',sS2h:'One slip per terminal',sAddB:'+ Scan reconciliation',sCardTot:'Card total',sRecN:'Reconciliation',sRe:'Scan again',sAgain:'Read numbers',sRemove:'Delete',sMore:'Other cards',sPrinted:'Total printed on the slip',sSum:'Sum',
sBadSum:'The sum does not match the printed total. Difference: ',sDup:'Same figures as another slip; check it is not a duplicate',
sS3:'Staff & orders',sBar:'Bar',sKit:'Kitchen',sOrd:'Orders qty',sDisc:'Discount',sCnt:'Count',sAmt:'Amount',sNotes:'Breakdowns & notes',sCashBr:'Cash payments breakdown',sStaffBr:'Staff credit breakdown',sGenBr:'Breakdown (Cosmo sheet)',sMgr:'Manager',
sNoL:'No Amazonas sales (NO SALES)',sQty:'Quantities sold',sAzBr:'Amazonas breakdown',sExport:'Prepare PDF',sNewB:'New report',sPrev:'Check the report before sending',sShareB:'Share / save PDF',sEdit:'Back to edit',
sNeed:'Still missing: ',sNeedNum:'sales figures',sNeedRec:'reconciliation photo (there are card sales)',sNeedAmt:'figures of reconciliation ',sNeedPic:'photo of reconciliation ',sNeedOk:'check of reconciliation ',sNeedOkS:'check of the yellow sales numbers',sWait:'Wait until the photo has been read',sWarnT:'Check before you continue:',sWarnGo:'Continue and make the PDF?',sWCash:'Cash received is empty',sWDiff:'Difference without a reason in ',
sOldT:'This report was already exported. If you are starting a new shift, tap "New report".',sNewAsk:'Clear this report and start a new one?',sDelAsk:'Delete this reconciliation?'}};
