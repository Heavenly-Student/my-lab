Lab.addResources([
{
 id: 'bilirubin-metabolism', title: 'Bilirubin metabolism: from red cell to stool',
 summary: 'The full pathway, step by step, with where each jaundice type breaks it.',
 html: `
<svg viewBox="0 0 760 330" role="img" aria-label="Bilirubin pathway">
 <defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor" style="color:var(--mut)"/></marker></defs>
 <rect class="b" x="10" y="20" width="110" height="50" rx="8"/><text x="65" y="42" text-anchor="middle">Old RBC</text><text x="65" y="58" text-anchor="middle">(120 days)</text>
 <rect class="b" x="160" y="20" width="130" height="50" rx="8"/><text x="225" y="42" text-anchor="middle">Macrophage</text><text x="225" y="58" text-anchor="middle">heme → biliverdin</text>
 <rect class="w" x="330" y="20" width="150" height="50" rx="8"/><text x="405" y="42" text-anchor="middle">Unconjugated (indirect)</text><text x="405" y="58" text-anchor="middle">bilirubin + albumin</text>
 <rect class="h" x="520" y="20" width="230" height="50" rx="8"/><text x="635" y="42" text-anchor="middle">Liver: uptake, UGT1A1</text><text x="635" y="58" text-anchor="middle">conjugation with glucuronic acid</text>
 <path class="l" d="M120 45H158" marker-end="url(#ar)"/><path class="l" d="M290 45H328" marker-end="url(#ar)"/><path class="l" d="M480 45H518" marker-end="url(#ar)"/>
 <rect class="b" x="520" y="130" width="230" height="50" rx="8"/><text x="635" y="152" text-anchor="middle">Conjugated (direct) bilirubin</text><text x="635" y="168" text-anchor="middle">into bile, to gallbladder, duct</text>
 <path class="l" d="M635 70V128" marker-end="url(#ar)"/>
 <rect class="b" x="520" y="230" width="230" height="50" rx="8"/><text x="635" y="252" text-anchor="middle">Gut bacteria → urobilinogen</text><text x="635" y="268" text-anchor="middle">→ stercobilin (brown stool)</text>
 <path class="l" d="M635 180V228" marker-end="url(#ar)"/>
 <rect class="b" x="290" y="230" width="190" height="50" rx="8"/><text x="385" y="252" text-anchor="middle">Reabsorbed → kidney</text><text x="385" y="268" text-anchor="middle">urobilin (yellow urine)</text>
 <path class="l" d="M518 255H482" marker-end="url(#ar)"/>
 <text x="20" y="150">Hemolysis: too much here ↑</text><text x="20" y="170">Gilbert, neonate: step at liver</text><text x="20" y="190">Obstruction: block after bile</text>
</svg>
<h2>Step by step</h2>
<ol>
<li><b>Breakdown.</b> Old red cells are removed in spleen, liver and marrow macrophages. Heme oxygenase opens the heme ring (releasing iron and CO) to make biliverdin; biliverdin reductase makes <b>unconjugated bilirubin</b>. About 80% of daily bilirubin (250 to 400 mg) comes from red cells.</li>
<li><b>Transport.</b> It is insoluble, so it travels bound to <b>albumin</b>. Drugs (sulfonamides) and low albumin can displace it, which is dangerous in newborns (kernicterus).</li>
<li><b>Uptake and conjugation.</b> The liver cell takes it up and <b>UGT1A1</b> adds glucuronic acid, making it water-soluble. Low UGT1A1 gives Gilbert (mild) or Crigler-Najjar (severe).</li>
<li><b>Excretion.</b> Conjugated bilirubin is pumped into bile (MRP2). Defects: Dubin-Johnson and Rotor syndromes (conjugated, otherwise benign).</li>
<li><b>Gut.</b> Bacteria deconjugate it to <b>urobilinogen</b>, then <b>stercobilin</b>, which colors stool. About 20% of urobilinogen is reabsorbed (enterohepatic cycle); a little reaches the kidney as urobilin, giving urine its color.</li>
</ol>
<h2>How each problem looks in the lab</h2>
<div class="tablewrap"><table><tr><th>Type</th><th>Bilirubin</th><th>Urine bilirubin</th><th>Urine urobilinogen</th><th>Stool</th></tr>
<tr><td>Pre-hepatic (hemolysis)</td><td>Indirect ↑</td><td>Negative</td><td>↑</td><td>Normal or dark</td></tr>
<tr><td>Hepatic (hepatitis)</td><td>Both ↑</td><td>Positive</td><td>Normal or ↑</td><td>Normal or pale</td></tr>
<tr><td>Post-hepatic (obstruction)</td><td>Direct ↑</td><td>Positive</td><td>Low or absent</td><td>Pale, clay</td></tr></table></div>
`
},
{
 id: 'lft-patterns', title: 'LFT pattern cheat-sheet',
 summary: 'One table to read any set of liver results.',
 html: `<div class="tablewrap"><table><tr><th>Result</th><th>ALT/AST</th><th>ALP</th><th>GGT</th><th>Bili</th><th>Albumin / INR</th><th>Think</th></tr>
<tr><td>Acute hepatitis</td><td>↑↑↑</td><td>N or ↑</td><td>↑</td><td>↑ (both)</td><td>Usually N</td><td>Viral, toxin, ischemia</td></tr>
<tr><td>Alcoholic</td><td>AST:ALT &gt; 2, rarely &gt; 300</td><td>N or ↑</td><td>↑↑</td><td>↑</td><td>Variable</td><td>Alcohol</td></tr>
<tr><td>NAFLD</td><td>Mild ↑, ALT &gt; AST</td><td>N</td><td>↑ or N</td><td>N</td><td>N</td><td>Fatty liver</td></tr>
<tr><td>Obstruction</td><td>Mild ↑</td><td>↑↑↑</td><td>↑↑↑</td><td>Direct ↑↑</td><td>INR ↑ (vit K)</td><td>Stone, tumor, PBC</td></tr>
<tr><td>Cirrhosis</td><td>N or mild ↑</td><td>N or ↑</td><td>↑</td><td>↑ late</td><td>Albumin ↓, INR ↑</td><td>Failing synthesis</td></tr>
<tr><td>Hemolysis</td><td>N (AST ↑ slightly)</td><td>N</td><td>N</td><td>Indirect ↑</td><td>N</td><td>Check LDH, haptoglobin</td></tr>
<tr><td>Bone disease</td><td>N</td><td>↑</td><td>N</td><td>N</td><td>N</td><td>Paget, rickets, mets</td></tr></table></div>
<p>R-factor = (ALT÷ULN) ÷ (ALP÷ULN): above 5 hepatocellular, below 2 cholestatic, between is mixed.</p>`
}
]);
