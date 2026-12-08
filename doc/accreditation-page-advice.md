# Accreditation page — final policy

**Date:** 2026-12-08
**Page:** `/accreditation`
**Status:** implemented

---

## 1. Final decision

- Accreditation certificates are **not published, viewable or downloadable** on
  the website.
- The page is a **listing only**: issuer, document name, scope, and a note that
  the original can be verified at the office.
- Parents and students verify by:
  1. contacting **JPK with centre code L02145**, or
  2. visiting the **MSA office** to view the originals.
- The only certificate image on the page is a **dummy SKM sample** for
  illustration. It is clearly labelled, contains no real student data, and is
  not a downloadable file.

This replaces the earlier idea of publishing a sharp or redacted SLaPB
certificate.

---

## 2. Why

A fully blurred certificate answers neither of the real questions:

1. Is the centre accredited?
2. Is the certificate from the Government of Malaysia?

But publishing the actual certificate creates a different problem: reuse,
forgery and privacy concerns. The client’s decision is to keep the documents
private and make verification a human process. That is acceptable as long as the
page does not look evasive.

The page therefore needs to answer the trust question in **text**, and make the
verification route obvious. The document itself is not the public proof; the
listing plus JPK/office verification is.

---

## 3. What the page now does

### Above the fold

- “Recognised. Verifiable.”
- `Merit Skills Academy is JPK Accredited Centre L02145.`
- Copy explains that certificates are verified with JPK or at the office.
- CTA: **Verify with us** (email).

### Student certification section

- Large dummy **SKM sample** with a visible `SAMPLE — DUMMY DATA` badge.
- Copy states clearly:
  - the SKM is issued by **JPK, Government of Malaysia**;
  - Merit delivers the training and assessment;
  - Merit does **not** issue the SKM.
- Click opens a full-view dialog over a blurred backdrop.
- No download link; the image is marked as a sample.

### Documents listing

- Text cards only: issuer, title, code, short scope.
- No certificate images, no preview buttons, no PDF links.
- Each card notes: “Original available for verification at the office.”
- Bottom note explains how to verify.

### Restricted documents

SSM, MBIP and MOF remain unpublished; the page says they are available on
request for verification.

---

## 4. The SKM samples

- Full-time sample:
  `resources/accreditation/Sample-SKM-Certificate.png`
  → `public/images/accreditation/sample-skm-certificate.png`
- PPT sample:
  `resources/accreditation/Sample-SKM-PPT-Certificate.png`
  → `public/images/accreditation/sample-skm-ppt-certificate.png`
- Both use dummy names, ICs and certificate numbers; safe for public display.
- Keep the `SAMPLE — DUMMY DATA` badges and explanatory captions.
- Do not replace them with real student certificates without consent and
  redaction.

---

## 5. Verification wording

Use:

> To verify, contact JPK with centre code **L02145**, or visit our office to view
> the original documents.

Do not invent a JPK verification URL. If the client wants a direct link later,
confirm the official JPK/DSD page first and add it to this page and to
`doc/TASKS.md`.

---

## 6. If the policy changes later

If the client later decides to publish the SLaPB, the safer options are:

- sharp certificate with a light “COPY — for verification” watermark, or
- sharp evidence strips (crest, title, centre code, programme table, validity)
  with the rest redacted.

Do not return to full-page blurring. It removes the proof and looks evasive.

---

## 7. Remaining follow-ups

- Confirm the current SLaPB validity if it is ever stated publicly; the copy on
  file says `01 February 2024 – 31 January 2027`.
- Confirm whether a direct JPK/DSD verification link should be added.
- Keep certificate files out of `public/`. Blurred and original copies live in
  `resources/private/accreditation/`.
