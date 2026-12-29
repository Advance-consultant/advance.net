// import { useEffect, useMemo, useState } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";

// import { waterRegistryApi as api } from "../services/waterRegistryApi";
// import { clearAuth, getCurrentUser } from "../lib/auth";

// /* ==========================================================================
//    STEPS
// ========================================================================== */

// const STEPS = [
//   { number: 1, title: "Basic Information" },
//   { number: 2, title: "Location & GIS" },
//   { number: 3, title: "Implementation Details" },
//   { number: 4, title: "Technical Details & Beneficiaries" },
//   { number: 5, title: "Flood Risk Assessment" },
//   { number: 6, title: "Risk Scoring" },
//   { number: 7, title: "Mitigation & Action Plan" },
//   { number: 8, title: "Review & Save" },
// ];

// /* ==========================================================================
//    OPTIONS
// ========================================================================== */

// const STATUS_OPTIONS = [
//   { value: "FUNCTIONAL", label: "Functional" },
//   { value: "PARTIALLY_FUNCTIONAL", label: "Partially Functional" },
//   { value: "NON_FUNCTIONAL", label: "Non-Functional" },
//   { value: "UNDER_MAINTENANCE", label: "Under Maintenance" },
//   { value: "ABANDONED", label: "Abandoned" },
//   { value: "UNKNOWN", label: "Unknown" },
// ];

// // const WATER_QUALITY_OPTIONS = [
// //   { value: "SAFE", label: "Safe" },
// //   { value: "UNSAFE", label: "Unsafe" },
// //   { value: "UNKNOWN", label: "Unknown" },
// // ];
// const WATER_QUALITY_OPTIONS = [
//   { value: "FRESH", label: "Fresh" },
//   { value: "BRACKISH", label: "Brackish" },
//   { value: "SALINE", label: "Saline" },
//   { value: "UNKNOWN", label: "Unknown" },
// ];

// const YIELD_UNITS = [
//   { value: "M3_PER_HOUR", label: "m³/hour" },
//   { value: "LITERS_PER_SECOND", label: "Litres/second" },
//   { value: "LITERS_PER_MINUTE", label: "Litres/minute" },
// ];

// const CHLORINATION_OPTIONS = [
//   { value: "CHLORINATED", label: "Chlorinated" },
//   { value: "NOT_CHLORINATED", label: "Not Chlorinated" },
//   { value: "NOT_REQUIRED", label: "Not Required" },
//   { value: "UNKNOWN", label: "Unknown" },
// ];

// const MANAGEMENT_OPTIONS = [
//   { value: "GOVERNMENT", label: "Government" },
//   {
//     value: "COMMUNITY_WATER_COMMITTEE",
//     label: "Community Water Committee",
//   },
//   { value: "PRIVATE_OPERATOR", label: "Private Operator" },
//   { value: "NGO", label: "NGO" },
//   { value: "INSTITUTION", label: "Institution" },
//   { value: "OTHER", label: "Other" },
//   { value: "UNKNOWN", label: "Unknown" },
// ];

// const FLOOD_IMPACT_OPTIONS = [
//   { value: "NO_IMPACT", label: "No Impact" },
//   { value: "MINOR_IMPACT", label: "Minor Impact" },
//   { value: "MODERATE_IMPACT", label: "Moderate Impact" },
//   { value: "MAJOR_IMPACT", label: "Major Impact" },
//   { value: "SEVERE_IMPACT", label: "Severe Impact" },
//   { value: "UNKNOWN", label: "Unknown" },
// ];

// const FLOOD_EXPOSURE_OPTIONS = [
//   { value: "NONE", label: "None" },
//   { value: "LOW", label: "Low" },
//   { value: "MODERATE", label: "Moderate" },
//   { value: "HIGH", label: "High" },
//   { value: "VERY_HIGH", label: "Very High" },
//   { value: "UNKNOWN", label: "Unknown" },
// ];

// const RISK_LEVEL_OPTIONS = [
//   { value: "LOW", label: "Low" },
//   { value: "MODERATE", label: "Moderate" },
//   { value: "HIGH", label: "High" },
//   { value: "VERY_HIGH", label: "Very High" },
//   { value: "UNKNOWN", label: "Unknown" },
// ];

// const STRUCTURAL_CONDITION_OPTIONS = [
//   { value: "GOOD", label: "Good" },
//   { value: "FAIR", label: "Fair" },
//   { value: "POOR", label: "Poor" },
//   { value: "CRITICAL", label: "Critical" },
//   { value: "UNKNOWN", label: "Unknown" },
// ];

// const YES_NO_UNKNOWN_OPTIONS = [
//   { value: "YES", label: "Yes" },
//   { value: "NO", label: "No" },
//   { value: "UNKNOWN", label: "Unknown" },
// ];

// const RISK_SCALE = [
//   { value: "1", label: "1 — Very Low" },
//   { value: "2", label: "2 — Low" },
//   { value: "3", label: "3 — Moderate" },
//   { value: "4", label: "4 — High" },
//   { value: "5", label: "5 — Very High" },
// ];

// const ACTION_PRIORITY_OPTIONS = [
//   { value: "LOW", label: "Low" },
//   { value: "MEDIUM", label: "Medium" },
//   { value: "HIGH", label: "High" },
//   { value: "URGENT", label: "Urgent" },
// ];

// const ACTION_STATUS_OPTIONS = [
//   { value: "NOT_STARTED", label: "Not Started" },
//   { value: "PLANNED", label: "Planned" },
//   { value: "IN_PROGRESS", label: "In Progress" },
//   { value: "COMPLETED", label: "Completed" },
//   { value: "ON_HOLD", label: "On Hold" },
// ];

// /* ==========================================================================
//    INITIAL FORM
// ========================================================================== */

// const INITIAL_FORM = {
//   // STEP 1
//   assessmentDate: "",
//   status: "",
//   managementType: "",
//   managementOperatorName: "",

//   // STEP 4
//   yieldValue: "",
//   yieldUnit: "",
//   storageAvailableM3: "",
//   waterQuality: "",
//   chlorinationStatus: "",
//   estimatedHouseholdsServed: "",
//   estimatedPopulationServed: "",
//   maintenanceRequired: false,

//   // STEP 5
//   floodImpact2023: "",
//   floodDamageDisruption2023: "",
//   currentFloodExposure: "",
//   distanceToRiverWadiDrainageM: "",
//   accessRisk: "",
//   contaminationRisk: "",
//   structuralProtectionCondition: "",
//   alternativeWaterSourceAvailable: "",
//   alternativeSourceDistanceKm: "",
//   criticalFacilitiesSettlementsServed: "",

//   // STEP 6
//   likelihood: "",
//   impact: "",

//   // STEP 7
//   recommendedImmediateAction: "",
//   preFloodMitigationRequired: "",
//   actionPriority: "",
//   responsibleFocalAgency: "",
//   targetCompletionDate: "",
//   estimatedCostUSD: "",
//   actionStatus: "",
// };

// /* ==========================================================================
//    HELPERS
// ========================================================================== */

// function today() {
//   return new Date().toISOString().slice(0, 10);
// }

// function enumLabel(value) {
//   if (!value) return "—";

//   return String(value)
//     .toLowerCase()
//     .split("_")
//     .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
//     .join(" ");
// }

// function getName(value) {
//   if (!value) return "—";

//   if (typeof value === "string") return value;

//   return value.name || value.title || value.label || "—";
// }

// function displayValue(value) {
//   if (value === true) return "Yes";
//   if (value === false) return "No";
//   if (value === "" || value === null || value === undefined) return "—";

//   return value;
// }

// function calculateRisk(likelihood, impact) {
//   const l = Number(likelihood);
//   const i = Number(impact);

//   if (
//     !Number.isInteger(l) ||
//     !Number.isInteger(i) ||
//     l < 1 ||
//     l > 5 ||
//     i < 1 ||
//     i > 5
//   ) {
//     return {
//       score: null,
//       category: "",
//     };
//   }

//   const score = l * i;

//   let category = "LOW";

//   if (score >= 17) {
//     category = "CRITICAL";
//   } else if (score >= 10) {
//     category = "HIGH";
//   } else if (score >= 5) {
//     category = "MODERATE";
//   }

//   return {
//     score,
//     category,
//   };
// }

// /* ==========================================================================
//    FIELD COMPONENTS
// ========================================================================== */

// function Field({
//   label,
//   required = false,
//   help,
//   error,
//   ...props
// }) {
//   return (
//     <div>
//       <label className="mb-2 block text-sm font-semibold text-slate-700">
//         {label}

//         {required && <span className="ml-1 text-red-600">*</span>}
//       </label>

//       <input
//         {...props}
//         className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition ${
//           error
//             ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
//             : "border-slate-300 focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100"
//         }`}
//       />

//       {help && !error && (
//         <p className="mt-1.5 text-xs leading-5 text-slate-500">
//           {help}
//         </p>
//       )}

//       {error && (
//         <p className="mt-1.5 text-xs font-medium text-red-600">
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }

// function SelectField({
//   label,
//   options,
//   placeholder = "Select",
//   required = false,
//   help,
//   error,
//   ...props
// }) {
//   return (
//     <div>
//       <label className="mb-2 block text-sm font-semibold text-slate-700">
//         {label}

//         {required && <span className="ml-1 text-red-600">*</span>}
//       </label>

//       <select
//         {...props}
//         className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition ${
//           error
//             ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
//             : "border-slate-300 focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100"
//         }`}
//       >
//         <option value="">{placeholder}</option>

//         {options.map((option) => (
//           <option
//             key={option.value}
//             value={option.value}
//           >
//             {option.label}
//           </option>
//         ))}
//       </select>

//       {help && !error && (
//         <p className="mt-1.5 text-xs leading-5 text-slate-500">
//           {help}
//         </p>
//       )}

//       {error && (
//         <p className="mt-1.5 text-xs font-medium text-red-600">
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }

// function TextareaField({
//   label,
//   value,
//   onChange,
//   placeholder,
//   help,
//   error,
//   required = false,
//   rows = 4,
//   maxLength = 5000,
// }) {
//   return (
//     <div>
//       <label className="mb-2 block text-sm font-semibold text-slate-700">
//         {label}

//         {required && <span className="ml-1 text-red-600">*</span>}
//       </label>

//       <textarea
//         rows={rows}
//         maxLength={maxLength}
//         value={value}
//         onChange={onChange}
//         placeholder={placeholder}
//         className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition ${
//           error
//             ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
//             : "border-slate-300 focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100"
//         }`}
//       />

//       {help && !error && (
//         <p className="mt-1.5 text-xs leading-5 text-slate-500">
//           {help}
//         </p>
//       )}

//       {error && (
//         <p className="mt-1.5 text-xs font-medium text-red-600">
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }

// function ReadOnlyField({ label, value }) {
//   return (
//     <div>
//       <p className="mb-2 text-sm font-semibold text-slate-600">
//         {label}
//       </p>

//       <div className="min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700">
//         {displayValue(value)}
//       </div>
//     </div>
//   );
// }

// /* ==========================================================================
//    SECTION / PROGRESS COMPONENTS
// ========================================================================== */

// function SectionTitle({
//   step,
//   title,
//   description,
// }) {
//   return (
//     <div className="border-b border-slate-200 pb-5">
//       <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2FA8E1]">
//         Step {step} of 8
//       </p>

//       <h2 className="mt-1 text-2xl font-bold text-slate-900">
//         {title}
//       </h2>

//       {description && (
//         <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
//           {description}
//         </p>
//       )}
//     </div>
//   );
// }

// function StepProgress({ currentStep }) {
//   return (
//     <div className="overflow-x-auto">
//       <div className="flex min-w-[920px] items-start gap-2">
//         {STEPS.map((step) => {
//           const completed = step.number < currentStep;
//           const active = step.number === currentStep;

//           return (
//             <div
//               key={step.number}
//               className="flex min-w-[105px] flex-1 items-start"
//             >
//               <div className="w-full">
//                 <div
//                   className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
//                     completed
//                       ? "bg-emerald-600 text-white"
//                       : active
//                         ? "bg-[#2FA8E1] text-white"
//                         : "bg-slate-200 text-slate-500"
//                   }`}
//                 >
//                   {completed ? "✓" : step.number}
//                 </div>

//                 <p
//                   className={`mt-2 text-xs font-semibold leading-4 ${
//                     active
//                       ? "text-[#2FA8E1]"
//                       : completed
//                         ? "text-emerald-700"
//                         : "text-slate-500"
//                   }`}
//                 >
//                   {step.title}
//                 </p>
//               </div>

//               {step.number < 8 && (
//                 <div
//                   className={`mt-4 h-[2px] min-w-4 flex-1 ${
//                     completed
//                       ? "bg-emerald-500"
//                       : "bg-slate-200"
//                   }`}
//                 />
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// /* ==========================================================================
//    STEP 1 — BASIC INFORMATION
// ========================================================================== */

// function StepOne({
//   form,
//   change,
//   errors,
//   point,
// }) {
//   return (
//     <>
//       <SectionTitle
//         step={1}
//         title="Basic Information"
//         description="Confirm the selected Water Source and record the basic information for this field assessment."
//       />

//       <div className="mt-6 rounded-xl border border-sky-100 bg-sky-50 p-4">
//         <p className="text-xs font-bold uppercase tracking-wide text-sky-700">
//           Selected Water Source
//         </p>

//         <div className="mt-3 grid gap-4 md:grid-cols-3">
//           <div>
//             <p className="text-xs text-slate-500">
//               Water Source Code
//             </p>

//             <p className="mt-1 font-bold text-slate-900">
//               {point.waterPointCode || "—"}
//             </p>
//           </div>

//           <div>
//             <p className="text-xs text-slate-500">
//               Water Source Name
//             </p>

//             <p className="mt-1 font-bold text-slate-900">
//               {point.waterPointName ||
//                 point.villageOrSite ||
//                 "—"}
//             </p>
//           </div>

//           <div>
//             <p className="text-xs text-slate-500">
//               Source Type
//             </p>

//             <p className="mt-1 font-bold text-slate-900">
//               {enumLabel(point.waterSourceType)}
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="mt-6 grid gap-5 md:grid-cols-2">
//         <Field
//           label="Assessment Date"
//           type="date"
//           required
//           max={today()}
//           value={form.assessmentDate}
//           error={errors.assessmentDate}
//           onChange={(e) =>
//             change("assessmentDate", e.target.value)
//           }
//         />

//         <SelectField
//           label="Current Operational Status"
//           required
//           options={STATUS_OPTIONS}
//           value={form.status}
//           error={errors.status}
//           onChange={(e) =>
//             change("status", e.target.value)
//           }
//         />

//         <SelectField
//           label="Management Type"
//           options={MANAGEMENT_OPTIONS}
//           value={form.managementType}
//           error={errors.managementType}
//           onChange={(e) =>
//             change("managementType", e.target.value)
//           }
//         />

//         <Field
//           label="Management / Operator Name"
//           type="text"
//           maxLength={300}
//           placeholder="e.g. Community Water Committee"
//           value={form.managementOperatorName}
//           error={errors.managementOperatorName}
//           onChange={(e) =>
//             change(
//               "managementOperatorName",
//               e.target.value,
//             )
//           }
//         />
//       </div>
//     </>
//   );
// }

// /* ==========================================================================
//    STEP 2 — LOCATION & GIS
// ========================================================================== */

// function StepTwo({ point }) {
//   const latitude =
//     point.latitude ??
//     point.coordinates?.latitude ??
//     point.location?.coordinates?.[1] ??
//     "—";

//   const longitude =
//     point.longitude ??
//     point.coordinates?.longitude ??
//     point.location?.coordinates?.[0] ??
//     "—";

//   return (
//     <>
//       <SectionTitle
//         step={2}
//         title="Location & GIS"
//         description="Review the registered geographical location of the selected Water Source."
//       />

//       <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
//         <p className="text-sm font-semibold text-amber-900">
//           Registry Information
//         </p>

//         <p className="mt-1 text-xs leading-5 text-amber-800">
//           Location information is read-only during
//           assessment. Changes to the master Water Source
//           must be made through the Water Source Registry.
//         </p>
//       </div>

//       <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
//         <ReadOnlyField
//           label="Region"
//           value={getName(point.region)}
//         />

//         <ReadOnlyField
//           label="District"
//           value={getName(point.district)}
//         />

//         <ReadOnlyField
//           label="Village / Settlement"
//           value={
//             point.villageOrSite ||
//             point.village ||
//             "—"
//           }
//         />

//         <ReadOnlyField
//           label="Latitude"
//           value={latitude}
//         />

//         <ReadOnlyField
//           label="Longitude"
//           value={longitude}
//         />

//         <ReadOnlyField
//           label="Water Source Type"
//           value={enumLabel(point.waterSourceType)}
//         />
//       </div>
//     </>
//   );
// }

// /* ==========================================================================
//    STEP 3 — IMPLEMENTATION DETAILS
// ========================================================================== */

// function StepThree({ point }) {
//   return (
//     <>
//       <SectionTitle
//         step={3}
//         title="Implementation Details"
//         description="Review the implementation and infrastructure information stored in the Water Source Registry."
//       />

//       <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
//         <p className="text-sm font-semibold text-amber-900">
//           Master Water Source Information
//         </p>

//         <p className="mt-1 text-xs leading-5 text-amber-800">
//           These details belong to the master Water Source
//           profile and are not overwritten by this
//           assessment.
//         </p>
//       </div>

//       <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
//         <ReadOnlyField
//           label="Implementing Organization"
//           value={
//             point.implementingOrganization ||
//             point.implementationOrganization ||
//             point.implementingOrg ||
//             "—"
//           }
//         />

//         <ReadOnlyField
//           label="Project / Programme"
//           value={
//             point.projectName ||
//             point.project ||
//             point.programmeName ||
//             "—"
//           }
//         />

//         <ReadOnlyField
//           label="Implementation Year"
//           value={
//             point.implementationYear ||
//             point.yearImplemented ||
//             "—"
//           }
//         />

//         <ReadOnlyField
//           label="Current Registry Status"
//           value={enumLabel(point.status)}
//         />

//         <ReadOnlyField
//           label="Power Source"
//           value={enumLabel(point.powerSource)}
//         />

//         <ReadOnlyField
//           label="Pump Type"
//           value={enumLabel(point.pumpType)}
//         />
//       </div>
//     </>
//   );
// }

// /* ==========================================================================
//    STEP 4 — TECHNICAL DETAILS & BENEFICIARIES
// ========================================================================== */

// function StepFour({
//   form,
//   change,
//   errors,
//   point,
// }) {
//   return (
//     <>
//       <SectionTitle
//         step={4}
//         title="Technical Details & Beneficiaries"
//         description="Record current technical conditions, production capacity, water quality and beneficiaries observed during this assessment."
//       />

//       <div className="mt-6">
//         <h3 className="text-base font-bold text-slate-900">
//           Registered Technical Information
//         </h3>

//         <p className="mt-1 text-sm text-slate-500">
//           These values come from the Water Source master
//           profile.
//         </p>

//         <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
//           <ReadOnlyField
//             label="Water Source Type"
//             value={enumLabel(point.waterSourceType)}
//           />

//           <ReadOnlyField
//             label="Depth"
//             value={
//               point.depthM !== undefined &&
//               point.depthM !== null
//                 ? `${point.depthM} m`
//                 : point.depth || "—"
//             }
//           />

//           <ReadOnlyField
//             label="Pump Type"
//             value={enumLabel(point.pumpType)}
//           />

//           <ReadOnlyField
//             label="Power Source"
//             value={enumLabel(point.powerSource)}
//           />
//         </div>
//       </div>

//       <div className="my-7 border-t border-slate-200" />

//       <div>
//         <h3 className="text-base font-bold text-slate-900">
//           Current Assessment Snapshot
//         </h3>

//         <p className="mt-1 text-sm text-slate-500">
//           These values become part of this historical
//           assessment record.
//         </p>

//         <div className="mt-5 grid gap-5 md:grid-cols-2">
//           <Field
//             label="Current Yield / Capacity"
//             type="number"
//             min="0"
//             step="any"
//             placeholder="Enter current yield"
//             value={form.yieldValue}
//             error={errors.yieldValue}
//             onChange={(e) =>
//               change("yieldValue", e.target.value)
//             }
//           />

//           <SelectField
//             label="Yield Unit"
//             options={YIELD_UNITS}
//             value={form.yieldUnit}
//             error={errors.yieldUnit}
//             onChange={(e) =>
//               change("yieldUnit", e.target.value)
//             }
//             help="Required when Current Yield / Capacity is entered."
//           />

//           <Field
//             label="Storage Available (m³)"
//             type="number"
//             min="0"
//             step="any"
//             placeholder="Enter available storage"
//             value={form.storageAvailableM3}
//             error={errors.storageAvailableM3}
//             onChange={(e) =>
//               change(
//                 "storageAvailableM3",
//                 e.target.value,
//               )
//             }
//           />

//           <SelectField
//             label="Water Quality"
//             options={WATER_QUALITY_OPTIONS}
//             value={form.waterQuality}
//             error={errors.waterQuality}
//             onChange={(e) =>
//               change("waterQuality", e.target.value)
//             }
//           />

//           <SelectField
//             label="Chlorination Status"
//             options={CHLORINATION_OPTIONS}
//             value={form.chlorinationStatus}
//             error={errors.chlorinationStatus}
//             onChange={(e) =>
//               change(
//                 "chlorinationStatus",
//                 e.target.value,
//               )
//             }
//           />

//           <div>
//             <p className="mb-2 text-sm font-semibold text-slate-700">
//               Maintenance
//             </p>

//             <label className="flex min-h-[42px] cursor-pointer items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-2.5">
//               <input
//                 type="checkbox"
//                 checked={form.maintenanceRequired}
//                 onChange={(e) =>
//                   change(
//                     "maintenanceRequired",
//                     e.target.checked,
//                   )
//                 }
//                 className="h-4 w-4"
//               />

//               <span className="text-sm font-semibold text-slate-700">
//                 Maintenance Required
//               </span>
//             </label>
//           </div>

//           <Field
//             label="Estimated Households Served"
//             type="number"
//             min="0"
//             step="1"
//             placeholder="Number of households"
//             value={form.estimatedHouseholdsServed}
//             error={errors.estimatedHouseholdsServed}
//             onChange={(e) =>
//               change(
//                 "estimatedHouseholdsServed",
//                 e.target.value,
//               )
//             }
//           />

//           <Field
//             label="Estimated Population Served"
//             type="number"
//             min="0"
//             step="1"
//             placeholder="Estimated population"
//             value={form.estimatedPopulationServed}
//             error={errors.estimatedPopulationServed}
//             onChange={(e) =>
//               change(
//                 "estimatedPopulationServed",
//                 e.target.value,
//               )
//             }
//           />
//         </div>
//       </div>
//     </>
//   );
// }

// /* ==========================================================================
//    STEP 5 — FLOOD RISK
// ========================================================================== */

// function StepFive({
//   form,
//   change,
//   errors,
// }) {
//   const alternativeAvailable =
//     form.alternativeWaterSourceAvailable === "YES";

//   return (
//     <>
//       <SectionTitle
//         step={5}
//         title="Flood Risk Assessment"
//         description="Record historical flood impacts, current exposure, access and contamination risks, structural protection and alternative water supply."
//       />

//       <div className="mt-6">
//         <h3 className="text-base font-bold text-slate-900">
//           Historical Flood Impact
//         </h3>

//         <div className="mt-5 grid gap-5 md:grid-cols-2">
//           <SelectField
//             label="2023 Flood Impact"
//             options={FLOOD_IMPACT_OPTIONS}
//             value={form.floodImpact2023}
//             error={errors.floodImpact2023}
//             onChange={(e) =>
//               change(
//                 "floodImpact2023",
//                 e.target.value,
//               )
//             }
//           />

//           <div className="md:col-span-2">
//             <TextareaField
//               label="2023 Damage / Service Disruption"
//               value={form.floodDamageDisruption2023}
//               error={errors.floodDamageDisruption2023}
//               placeholder="Describe physical damage, downtime, access problems, contamination or service disruption..."
//               onChange={(e) =>
//                 change(
//                   "floodDamageDisruption2023",
//                   e.target.value,
//                 )
//               }
//             />
//           </div>
//         </div>
//       </div>

//       <div className="my-7 border-t border-slate-200" />

//       <div>
//         <h3 className="text-base font-bold text-slate-900">
//           Current Flood Exposure
//         </h3>

//         <div className="mt-5 grid gap-5 md:grid-cols-2">
//           <SelectField
//             label="Current Flood Exposure"
//             options={FLOOD_EXPOSURE_OPTIONS}
//             value={form.currentFloodExposure}
//             error={errors.currentFloodExposure}
//             onChange={(e) =>
//               change(
//                 "currentFloodExposure",
//                 e.target.value,
//               )
//             }
//           />

//           <Field
//             label="Distance to River / Wadi / Drainage (m)"
//             type="number"
//             min="0"
//             step="any"
//             placeholder="Distance in metres"
//             value={form.distanceToRiverWadiDrainageM}
//             error={errors.distanceToRiverWadiDrainageM}
//             onChange={(e) =>
//               change(
//                 "distanceToRiverWadiDrainageM",
//                 e.target.value,
//               )
//             }
//           />

//           <SelectField
//             label="Access Risk"
//             options={RISK_LEVEL_OPTIONS}
//             value={form.accessRisk}
//             error={errors.accessRisk}
//             onChange={(e) =>
//               change("accessRisk", e.target.value)
//             }
//           />

//           <SelectField
//             label="Contamination Risk"
//             options={RISK_LEVEL_OPTIONS}
//             value={form.contaminationRisk}
//             error={errors.contaminationRisk}
//             onChange={(e) =>
//               change(
//                 "contaminationRisk",
//                 e.target.value,
//               )
//             }
//           />

//           <SelectField
//             label="Structural Protection Condition"
//             options={STRUCTURAL_CONDITION_OPTIONS}
//             value={form.structuralProtectionCondition}
//             error={errors.structuralProtectionCondition}
//             onChange={(e) =>
//               change(
//                 "structuralProtectionCondition",
//                 e.target.value,
//               )
//             }
//           />
//         </div>
//       </div>

//       <div className="my-7 border-t border-slate-200" />

//       <div>
//         <h3 className="text-base font-bold text-slate-900">
//           Alternative Water Supply
//         </h3>

//         <div className="mt-5 grid gap-5 md:grid-cols-2">
//           <SelectField
//             label="Alternative Water Source Available"
//             options={YES_NO_UNKNOWN_OPTIONS}
//             value={form.alternativeWaterSourceAvailable}
//             error={errors.alternativeWaterSourceAvailable}
//             onChange={(e) => {
//               const value = e.target.value;

//               change(
//                 "alternativeWaterSourceAvailable",
//                 value,
//               );

//               if (value !== "YES") {
//                 change(
//                   "alternativeSourceDistanceKm",
//                   "",
//                 );
//               }
//             }}
//           />

//           {alternativeAvailable && (
//             <Field
//               label="Alternative Source Distance (km)"
//               type="number"
//               min="0"
//               step="any"
//               value={form.alternativeSourceDistanceKm}
//               error={errors.alternativeSourceDistanceKm}
//               onChange={(e) =>
//                 change(
//                   "alternativeSourceDistanceKm",
//                   e.target.value,
//                 )
//               }
//               required
//             />
//           )}

//           <div className="md:col-span-2">
//             <TextareaField
//               label="Critical Facilities / Settlements Served"
//               value={
//                 form.criticalFacilitiesSettlementsServed
//               }
//               placeholder="Health centres, schools, IDP settlements, villages, markets, etc."
//               onChange={(e) =>
//                 change(
//                   "criticalFacilitiesSettlementsServed",
//                   e.target.value,
//                 )
//               }
//             />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// /* ==========================================================================
//    STEP 6 — RISK SCORING
// ========================================================================== */

// function StepSix({
//   form,
//   change,
//   errors,
// }) {
//   const risk = calculateRisk(
//     form.likelihood,
//     form.impact,
//   );

//   const styles = {
//     LOW:
//       "border-emerald-200 bg-emerald-50 text-emerald-800",

//     MODERATE:
//       "border-amber-200 bg-amber-50 text-amber-800",

//     HIGH:
//       "border-orange-200 bg-orange-50 text-orange-800",

//     CRITICAL:
//       "border-red-200 bg-red-50 text-red-800",
//   };

//   return (
//     <>
//       <SectionTitle
//         step={6}
//         title="Risk Scoring"
//         description="Select Likelihood and Impact. The displayed score is a preview; the backend independently calculates and stores the authoritative Risk Score and Risk Category."
//       />

//       <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
//         <h3 className="font-bold text-slate-900">
//           Risk Score = Likelihood × Impact
//         </h3>

//         <div className="mt-4 grid gap-2 sm:grid-cols-4">
//           <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
//             1–4 — Low
//           </div>

//           <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
//             5–9 — Moderate
//           </div>

//           <div className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-800">
//             10–16 — High
//           </div>

//           <div className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-800">
//             17–25 — Critical
//           </div>
//         </div>
//       </div>

//       <div className="mt-6 grid gap-5 md:grid-cols-2">
//         <SelectField
//           label="Likelihood"
//           required
//           options={RISK_SCALE}
//           value={form.likelihood}
//           error={errors.likelihood}
//           onChange={(e) =>
//             change("likelihood", e.target.value)
//           }
//         />

//         <SelectField
//           label="Impact"
//           required
//           options={RISK_SCALE}
//           value={form.impact}
//           error={errors.impact}
//           onChange={(e) =>
//             change("impact", e.target.value)
//           }
//         />
//       </div>

//       {!risk.score ? (
//         <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center">
//           <p className="font-semibold text-slate-700">
//             Select Likelihood and Impact
//           </p>

//           <p className="mt-1 text-sm text-slate-500">
//             The calculated risk will appear here.
//           </p>
//         </div>
//       ) : (
//         <div
//           className={`mt-7 rounded-2xl border p-6 ${
//             styles[risk.category]
//           }`}
//         >
//           <p className="text-xs font-bold uppercase tracking-wider">
//             Risk Preview
//           </p>

//           <div className="mt-4 grid gap-5 sm:grid-cols-3">
//             <div>
//               <p className="text-xs opacity-70">
//                 Calculation
//               </p>

//               <p className="mt-1 text-xl font-bold">
//                 {form.likelihood} × {form.impact}
//               </p>
//             </div>

//             <div>
//               <p className="text-xs opacity-70">
//                 Risk Score
//               </p>

//               <p className="mt-1 text-3xl font-bold">
//                 {risk.score}
//               </p>
//             </div>

//             <div>
//               <p className="text-xs opacity-70">
//                 Risk Category
//               </p>

//               <p className="mt-1 text-xl font-bold">
//                 {enumLabel(risk.category)}
//               </p>
//             </div>
//           </div>

//           <p className="mt-5 border-t border-current/10 pt-4 text-xs opacity-75">
//             The Risk Score and Risk Category are not
//             submitted by the frontend. The server
//             recalculates them from Likelihood and Impact.
//           </p>
//         </div>
//       )}
//     </>
//   );
// }

// /* ==========================================================================
//    STEP 7 — MITIGATION & ACTION PLAN
// ========================================================================== */

// function StepSeven({
//   form,
//   change,
//   errors,
// }) {
//   return (
//     <>
//       <SectionTitle
//         step={7}
//         title="Mitigation & Action Plan"
//         description="Record the immediate action, mitigation requirements, priority, responsible agency, cost, target date and implementation status."
//       />

//       <div className="mt-6">
//         <h3 className="text-base font-bold text-slate-900">
//           Recommended Actions
//         </h3>

//         <p className="mt-1 text-sm text-slate-500">
//           Define what should be done to reduce the
//           identified risks and maintain Water Source
//           service continuity.
//         </p>

//         <div className="mt-5 grid gap-5">
//           <TextareaField
//             label="Recommended Immediate Action"
//             value={form.recommendedImmediateAction}
//             error={errors.recommendedImmediateAction}
//             placeholder="Describe the immediate action required for this Water Source..."
//             onChange={(e) =>
//               change(
//                 "recommendedImmediateAction",
//                 e.target.value,
//               )
//             }
//           />

//           <TextareaField
//             label="Pre-Flood Mitigation Required"
//             value={form.preFloodMitigationRequired}
//             error={errors.preFloodMitigationRequired}
//             placeholder="Describe the mitigation measures required before future flooding..."
//             onChange={(e) =>
//               change(
//                 "preFloodMitigationRequired",
//                 e.target.value,
//               )
//             }
//           />
//         </div>
//       </div>

//       <div className="my-7 border-t border-slate-200" />

//       <div>
//         <h3 className="text-base font-bold text-slate-900">
//           Action Planning
//         </h3>

//         <div className="mt-5 grid gap-5 md:grid-cols-2">
//           <SelectField
//             label="Action Priority"
//             options={ACTION_PRIORITY_OPTIONS}
//             value={form.actionPriority}
//             error={errors.actionPriority}
//             onChange={(e) =>
//               change(
//                 "actionPriority",
//                 e.target.value,
//               )
//             }
//           />

//           <SelectField
//             label="Action Status"
//             options={ACTION_STATUS_OPTIONS}
//             value={form.actionStatus}
//             error={errors.actionStatus}
//             onChange={(e) =>
//               change(
//                 "actionStatus",
//                 e.target.value,
//               )
//             }
//           />

//           <Field
//             label="Responsible Focal Agency"
//             type="text"
//             maxLength={300}
//             placeholder="e.g. MOEWR, District Authority, Partner"
//             value={form.responsibleFocalAgency}
//             error={errors.responsibleFocalAgency}
//             onChange={(e) =>
//               change(
//                 "responsibleFocalAgency",
//                 e.target.value,
//               )
//             }
//           />

//           <Field
//             label="Target Completion Date"
//             type="date"
//             value={form.targetCompletionDate}
//             error={errors.targetCompletionDate}
//             onChange={(e) =>
//               change(
//                 "targetCompletionDate",
//                 e.target.value,
//               )
//             }
//             help="A future target date is allowed."
//           />

//           <Field
//             label="Estimated Cost (USD)"
//             type="number"
//             min="0"
//             step="any"
//             placeholder="0.00"
//             value={form.estimatedCostUSD}
//             error={errors.estimatedCostUSD}
//             onChange={(e) =>
//               change(
//                 "estimatedCostUSD",
//                 e.target.value,
//               )
//             }
//           />
//         </div>
//       </div>

//       <div className="mt-7 rounded-xl border border-sky-100 bg-sky-50 p-4">
//         <p className="text-sm font-semibold text-sky-900">
//           Evidence Upload
//         </p>

//         <p className="mt-1 text-xs leading-5 text-sky-800">
//           Photos and PDF supporting documents will be
//           uploaded after the assessment record has been
//           created. This ensures every evidence file is
//           linked to a valid Assessment ID.
//         </p>
//       </div>
//     </>
//   );
// }

// /* ==========================================================================
//    REVIEW COMPONENTS
// ========================================================================== */

// function ReviewItem({
//   label,
//   value,
//   enumValue = false,
// }) {
//   const finalValue =
//     enumValue && value
//       ? enumLabel(value)
//       : displayValue(value);

//   return (
//     <div className="border-b border-slate-100 py-3 last:border-b-0">
//       <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
//         {label}
//       </dt>

//       <dd className="mt-1 whitespace-pre-wrap text-sm font-medium text-slate-800">
//         {finalValue}
//       </dd>
//     </div>
//   );
// }

// function ReviewSection({
//   title,
//   step,
//   children,
//   goToStep,
// }) {
//   return (
//     <section className="rounded-xl border border-slate-200 bg-white">
//       <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
//         <h3 className="font-bold text-slate-900">
//           {title}
//         </h3>

//         <button
//           type="button"
//           onClick={() => goToStep(step)}
//           className="text-sm font-semibold text-[#2FA8E1]"
//         >
//           Edit
//         </button>
//       </div>

//       <dl className="px-5">
//         {children}
//       </dl>
//     </section>
//   );
// }

// /* ==========================================================================
//    STEP 8 — REVIEW & SAVE
// ========================================================================== */

// function StepEight({
//   form,
//   point,
//   saving,
//   submitError,
//   onSubmit,
//   goToStep,
// }) {
//   const risk = calculateRisk(
//     form.likelihood,
//     form.impact,
//   );

//   return (
//     <>
//       <SectionTitle
//         step={8}
//         title="Review & Save"
//         description="Review the complete assessment before saving. Once saved, this assessment becomes part of the permanent historical record for the selected Water Source."
//       />

//       <div className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-5">
//         <p className="text-sm font-bold text-sky-900">
//           Water Source
//         </p>

//         <div className="mt-3 grid gap-4 md:grid-cols-4">
//           <div>
//             <p className="text-xs text-sky-700">
//               Code
//             </p>

//             <p className="mt-1 font-bold text-slate-900">
//               {point.waterPointCode || "—"}
//             </p>
//           </div>

//           <div>
//             <p className="text-xs text-sky-700">
//               Name
//             </p>

//             <p className="mt-1 font-bold text-slate-900">
//               {point.waterPointName ||
//                 point.villageOrSite ||
//                 "—"}
//             </p>
//           </div>

//           <div>
//             <p className="text-xs text-sky-700">
//               Type
//             </p>

//             <p className="mt-1 font-bold text-slate-900">
//               {enumLabel(point.waterSourceType)}
//             </p>
//           </div>

//           <div>
//             <p className="text-xs text-sky-700">
//               Location
//             </p>

//             <p className="mt-1 font-bold text-slate-900">
//               {getName(point.district)},{" "}
//               {getName(point.region)}
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="mt-6 grid gap-5 lg:grid-cols-2">
//         <ReviewSection
//           title="Basic Information"
//           step={1}
//           goToStep={goToStep}
//         >
//           <ReviewItem
//             label="Assessment Date"
//             value={form.assessmentDate}
//           />

//           <ReviewItem
//             label="Operational Status"
//             value={form.status}
//             enumValue
//           />

//           <ReviewItem
//             label="Management Type"
//             value={form.managementType}
//             enumValue
//           />

//           <ReviewItem
//             label="Management / Operator"
//             value={form.managementOperatorName}
//           />
//         </ReviewSection>

//         <ReviewSection
//           title="Technical & Beneficiaries"
//           step={4}
//           goToStep={goToStep}
//         >
//           <ReviewItem
//             label="Current Yield"
//             value={
//               form.yieldValue
//                 ? `${form.yieldValue} ${enumLabel(
//                     form.yieldUnit,
//                   )}`
//                 : "—"
//             }
//           />

//           <ReviewItem
//             label="Storage Available"
//             value={
//               form.storageAvailableM3 !== ""
//                 ? `${form.storageAvailableM3} m³`
//                 : "—"
//             }
//           />

//           <ReviewItem
//             label="Water Quality"
//             value={form.waterQuality}
//             enumValue
//           />

//           <ReviewItem
//             label="Chlorination"
//             value={form.chlorinationStatus}
//             enumValue
//           />

//           <ReviewItem
//             label="Maintenance Required"
//             value={form.maintenanceRequired}
//           />

//           <ReviewItem
//             label="Estimated Households"
//             value={form.estimatedHouseholdsServed}
//           />

//           <ReviewItem
//             label="Estimated Population"
//             value={form.estimatedPopulationServed}
//           />
//         </ReviewSection>

//         <ReviewSection
//           title="Flood Risk Assessment"
//           step={5}
//           goToStep={goToStep}
//         >
//           <ReviewItem
//             label="2023 Flood Impact"
//             value={form.floodImpact2023}
//             enumValue
//           />

//           <ReviewItem
//             label="2023 Damage / Disruption"
//             value={form.floodDamageDisruption2023}
//           />

//           <ReviewItem
//             label="Current Flood Exposure"
//             value={form.currentFloodExposure}
//             enumValue
//           />

//           <ReviewItem
//             label="Distance to River / Wadi / Drainage"
//             value={
//               form.distanceToRiverWadiDrainageM !== ""
//                 ? `${form.distanceToRiverWadiDrainageM} m`
//                 : "—"
//             }
//           />

//           <ReviewItem
//             label="Access Risk"
//             value={form.accessRisk}
//             enumValue
//           />

//           <ReviewItem
//             label="Contamination Risk"
//             value={form.contaminationRisk}
//             enumValue
//           />

//           <ReviewItem
//             label="Structural Protection"
//             value={form.structuralProtectionCondition}
//             enumValue
//           />

//           <ReviewItem
//             label="Alternative Source Available"
//             value={form.alternativeWaterSourceAvailable}
//             enumValue
//           />

//           <ReviewItem
//             label="Alternative Source Distance"
//             value={
//               form.alternativeSourceDistanceKm !== ""
//                 ? `${form.alternativeSourceDistanceKm} km`
//                 : "—"
//             }
//           />

//           <ReviewItem
//             label="Critical Facilities / Settlements"
//             value={
//               form.criticalFacilitiesSettlementsServed
//             }
//           />
//         </ReviewSection>

//         <ReviewSection
//           title="Risk Scoring"
//           step={6}
//           goToStep={goToStep}
//         >
//           <ReviewItem
//             label="Likelihood"
//             value={form.likelihood}
//           />

//           <ReviewItem
//             label="Impact"
//             value={form.impact}
//           />

//           <ReviewItem
//             label="Risk Score Preview"
//             value={risk.score}
//           />

//           <ReviewItem
//             label="Risk Category Preview"
//             value={risk.category}
//             enumValue
//           />
//         </ReviewSection>

//         <div className="lg:col-span-2">
//           <ReviewSection
//             title="Mitigation & Action Plan"
//             step={7}
//             goToStep={goToStep}
//           >
//             <ReviewItem
//               label="Recommended Immediate Action"
//               value={form.recommendedImmediateAction}
//             />

//             <ReviewItem
//               label="Pre-Flood Mitigation Required"
//               value={form.preFloodMitigationRequired}
//             />

//             <ReviewItem
//               label="Action Priority"
//               value={form.actionPriority}
//               enumValue
//             />

//             <ReviewItem
//               label="Responsible Focal Agency"
//               value={form.responsibleFocalAgency}
//             />

//             <ReviewItem
//               label="Target Completion Date"
//               value={form.targetCompletionDate}
//             />

//             <ReviewItem
//               label="Estimated Cost USD"
//               value={
//                 form.estimatedCostUSD !== ""
//                   ? `$${Number(
//                       form.estimatedCostUSD,
//                     ).toLocaleString()}`
//                   : "—"
//               }
//             />

//             <ReviewItem
//               label="Action Status"
//               value={form.actionStatus}
//               enumValue
//             />
//           </ReviewSection>
//         </div>
//       </div>

//       <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
//         <p className="font-bold text-amber-900">
//           Before Saving
//         </p>

//         <p className="mt-2 text-sm leading-6 text-amber-800">
//           Confirm that the assessment information is
//           correct. Saving creates a new historical
//           assessment; it does not overwrite previous
//           assessments.
//         </p>
//       </div>

//       {submitError && (
//         <div
//           className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4"
//           role="alert"
//         >
//           <p className="font-semibold text-red-800">
//             Assessment could not be saved.
//           </p>

//           <p className="mt-1 text-sm text-red-700">
//             {submitError}
//           </p>
//         </div>
//       )}

//       <div className="mt-6 flex justify-end">
//         <button
//           type="button"
//           disabled={saving}
//           onClick={onSubmit}
//           className="rounded-xl bg-emerald-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
//         >
//           {saving
//             ? "Saving Assessment..."
//             : "Save Assessment"}
//         </button>
//       </div>
//     </>
//   );
// }

// /* ==========================================================================
//    MAIN PAGE
// ========================================================================== */

// export default function NewAssessment() {
//   const { waterPointId } = useParams();

//   const navigate = useNavigate();

//   const user = getCurrentUser();

//   const [point, setPoint] = useState(null);

//   const [loading, setLoading] = useState(true);

//   const [loadError, setLoadError] = useState("");

//   const [currentStep, setCurrentStep] =
//     useState(1);

//   const [form, setForm] =
//     useState(INITIAL_FORM);

//   const [errors, setErrors] =
//     useState({});

//   const [saving, setSaving] =
//     useState(false);

//   const [submitError, setSubmitError] =
//     useState("");

//   /* ========================================================================
//      LOAD WATER SOURCE
//   ======================================================================== */

//   useEffect(() => {
//     const controller = new AbortController();

//     let active = true;

//     async function loadPoint() {
//       setLoading(true);
//       setLoadError("");

//       try {
//         const response =
//           await api.getWaterPoint(
//             waterPointId,
//             controller.signal,
//           );

//         if (!active) return;

//         const selectedPoint =
//           response?.data || response;

//         if (!selectedPoint?._id) {
//           throw new Error(
//             "Water Source could not be found.",
//           );
//         }

//         setPoint(selectedPoint);
//       } catch (error) {
//         if (
//           active &&
//           !controller.signal.aborted
//         ) {
//           setLoadError(
//             error.message ||
//               "Unable to load Water Source.",
//           );
//         }
//       } finally {
//         if (active) {
//           setLoading(false);
//         }
//       }
//     }

//     if (!waterPointId) {
//       setLoadError(
//         "Water Source ID is missing.",
//       );

//       setLoading(false);

//       return () => {};
//     }

//     loadPoint();

//     return () => {
//       active = false;
//       controller.abort();
//     };
//   }, [waterPointId]);

//   /* ========================================================================
//      FIELD CHANGE
//   ======================================================================== */

//   function change(field, value) {
//     setForm((current) => ({
//       ...current,
//       [field]: value,
//     }));

//     setErrors((current) => {
//       if (!current[field]) {
//         return current;
//       }

//       const next = {
//         ...current,
//       };

//       delete next[field];

//       return next;
//     });

//     setSubmitError("");
//   }

//   /* ========================================================================
//      VALIDATION
//   ======================================================================== */

//   function validateStep(step) {
//     const nextErrors = {};

//     if (step === 1) {
//       if (!form.assessmentDate) {
//         nextErrors.assessmentDate =
//           "Assessment date is required.";
//       }

//       if (
//         form.assessmentDate &&
//         form.assessmentDate > today()
//       ) {
//         nextErrors.assessmentDate =
//           "Assessment date cannot be in the future.";
//       }

//       if (!form.status) {
//         nextErrors.status =
//           "Operational status is required.";
//       }
//     }

//     if (step === 4) {
//       if (
//         form.yieldValue !== "" &&
//         Number(form.yieldValue) < 0
//       ) {
//         nextErrors.yieldValue =
//           "Yield cannot be negative.";
//       }

//       if (
//         form.yieldValue !== "" &&
//         !form.yieldUnit
//       ) {
//         nextErrors.yieldUnit =
//           "Select a yield unit.";
//       }

//       if (
//         form.storageAvailableM3 !== "" &&
//         Number(form.storageAvailableM3) < 0
//       ) {
//         nextErrors.storageAvailableM3 =
//           "Storage cannot be negative.";
//       }

//       if (
//         form.estimatedHouseholdsServed !== "" &&
//         Number(form.estimatedHouseholdsServed) < 0
//       ) {
//         nextErrors.estimatedHouseholdsServed =
//           "Households cannot be negative.";
//       }

//       if (
//         form.estimatedPopulationServed !== "" &&
//         Number(form.estimatedPopulationServed) < 0
//       ) {
//         nextErrors.estimatedPopulationServed =
//           "Population cannot be negative.";
//       }
//     }

//     if (step === 5) {
//       if (
//         form.distanceToRiverWadiDrainageM !== "" &&
//         Number(
//           form.distanceToRiverWadiDrainageM,
//         ) < 0
//       ) {
//         nextErrors.distanceToRiverWadiDrainageM =
//           "Distance cannot be negative.";
//       }

//       if (
//         form.alternativeWaterSourceAvailable ===
//           "YES" &&
//         form.alternativeSourceDistanceKm === ""
//       ) {
//         nextErrors.alternativeSourceDistanceKm =
//           "Alternative Source Distance is required.";
//       }

//       if (
//         form.alternativeSourceDistanceKm !== "" &&
//         Number(
//           form.alternativeSourceDistanceKm,
//         ) < 0
//       ) {
//         nextErrors.alternativeSourceDistanceKm =
//           "Distance cannot be negative.";
//       }
//     }

//     if (step === 6) {
//       const likelihood = Number(
//         form.likelihood,
//       );

//       const impact = Number(form.impact);

//       if (
//         !Number.isInteger(likelihood) ||
//         likelihood < 1 ||
//         likelihood > 5
//       ) {
//         nextErrors.likelihood =
//           "Likelihood is required and must be between 1 and 5.";
//       }

//       if (
//         !Number.isInteger(impact) ||
//         impact < 1 ||
//         impact > 5
//       ) {
//         nextErrors.impact =
//           "Impact is required and must be between 1 and 5.";
//       }
//     }

//     if (step === 7) {
//       if (
//         form.estimatedCostUSD !== "" &&
//         Number(form.estimatedCostUSD) < 0
//       ) {
//         nextErrors.estimatedCostUSD =
//           "Estimated cost cannot be negative.";
//       }
//     }

//     setErrors(nextErrors);

//     return (
//       Object.keys(nextErrors).length === 0
//     );
//   }

//   /* ========================================================================
//      VALIDATE ALL BEFORE SUBMISSION
//   ======================================================================== */

//   function validateAll() {
//     for (const step of [
//       1,
//       4,
//       5,
//       6,
//       7,
//     ]) {
//       if (!validateStep(step)) {
//         setCurrentStep(step);

//         window.scrollTo({
//           top: 0,
//           behavior: "smooth",
//         });

//         return false;
//       }
//     }

//     return true;
//   }

//   /* ========================================================================
//      NAVIGATION
//   ======================================================================== */

//   function nextStep() {
//     if (!validateStep(currentStep)) {
//       window.scrollTo({
//         top: 0,
//         behavior: "smooth",
//       });

//       return;
//     }

//     setCurrentStep((step) =>
//       Math.min(8, step + 1),
//     );

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   }

//   function previousStep() {
//     setErrors({});
//     setSubmitError("");

//     setCurrentStep((step) =>
//       Math.max(1, step - 1),
//     );

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   }

//   function goToStep(step) {
//     setErrors({});
//     setSubmitError("");

//     setCurrentStep(step);

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   }

//   /* ========================================================================
//      BUILD BACKEND PAYLOAD
//   ======================================================================== */

//   function buildPayload() {
//     const payload = {};

//     const numericFields = new Set([
//       "yieldValue",
//       "storageAvailableM3",
//       "estimatedHouseholdsServed",
//       "estimatedPopulationServed",
//       "distanceToRiverWadiDrainageM",
//       "alternativeSourceDistanceKm",
//       "likelihood",
//       "impact",
//       "estimatedCostUSD",
//     ]);

//     Object.entries(form).forEach(
//       ([key, value]) => {
//         /*
//          * Keep boolean values such as
//          * maintenanceRequired.
//          */
//         if (typeof value === "boolean") {
//           payload[key] = value;
//           return;
//         }

//         /*
//          * Do not send empty optional fields.
//          */
//         if (
//           value === "" ||
//           value === null ||
//           value === undefined
//         ) {
//           return;
//         }

//         /*
//          * Convert numeric fields to numbers.
//          */
//         if (numericFields.has(key)) {
//           payload[key] = Number(value);
//           return;
//         }

//         payload[key] = value;
//       },
//     );

//     /*
//      * SECURITY / DATA INTEGRITY:
//      *
//      * Never send riskScore or riskCategory.
//      * Backend calculates both.
//      */

//     delete payload.riskScore;
//     delete payload.riskCategory;

//     /*
//      * Conditional backend rule:
//      *
//      * Alternative distance is only valid
//      * when alternative source = YES.
//      */

//     if (
//       payload.alternativeWaterSourceAvailable !==
//       "YES"
//     ) {
//       delete payload.alternativeSourceDistanceKm;
//     }

//     return payload;
//   }

//   /* ========================================================================
//      SAVE ASSESSMENT
//   ======================================================================== */

//   async function saveAssessment() {
//     if (saving) return;

//     setSubmitError("");

//     if (!validateAll()) {
//       return;
//     }

//     setSaving(true);

//     try {
//       const payload = buildPayload();

//       const response =
//         await api.createAssessment(
//           waterPointId,
//           payload,
//         );

//       const assessment =
//         response?.data || response;

//       const assessmentId =
//         assessment?._id ||
//         assessment?.id;

//       /*
//        * Assessment created successfully.
//        *
//        * Evidence upload comes next.
//        */

//       if (assessmentId) {
//         navigate(
//           `/water-assessment/assessment/${assessmentId}`,
//           {
//             replace: true,
//           },
//         );

//         return;
//       }

//       /*
//        * Fallback until details route is built.
//        */

//       navigate(
//         "/water-assessment/mine",
//         {
//           replace: true,
//         },
//       );
//     } catch (error) {
//       /*
//        * Backend validation fields.
//        */

//       if (
//         error?.fields &&
//         Object.keys(error.fields).length
//       ) {
//         setErrors(error.fields);
//       }

//       setSubmitError(
//         error?.message ||
//           "Unable to save the assessment. Please review the information and try again.",
//       );

//       window.scrollTo({
//         top: 0,
//         behavior: "smooth",
//       });
//     } finally {
//       setSaving(false);
//     }
//   }

//   /* ========================================================================
//      LOGOUT
//   ======================================================================== */

//   function logout() {
//     clearAuth();

//     navigate("/AdminLogin", {
//       replace: true,
//     });
//   }

//   /* ========================================================================
//      SELECTED SOURCE
//   ======================================================================== */

//   const selectedTitle = useMemo(() => {
//     if (!point) return "";

//     return (
//       point.waterPointCode ||
//       point.waterPointName ||
//       point.villageOrSite ||
//       "Water Source"
//     );
//   }, [point]);

//   /* ========================================================================
//      LOADING
//   ======================================================================== */

//   if (loading) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
//         <div className="rounded-2xl border border-slate-200 bg-white px-8 py-7 text-center shadow-sm">
//           <p className="font-semibold text-slate-800">
//             Loading Water Source...
//           </p>

//           <p className="mt-1 text-sm text-slate-500">
//             Preparing assessment form.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   /* ========================================================================
//      LOAD ERROR
//   ======================================================================== */

//   if (loadError || !point) {
//     return (
//       <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
//         <div className="w-full max-w-lg rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
//           <h1 className="text-xl font-bold text-slate-900">
//             Unable to Start Assessment
//           </h1>

//           <p className="mt-2 text-sm text-red-700">
//             {loadError ||
//               "Water Source not found."}
//           </p>

//           <Link
//             to="/water-assessment/sources"
//             className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
//           >
//             Back to Water Sources
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   /* ========================================================================
//      PAGE
//   ======================================================================== */

//   return (
//     <div className="min-h-screen bg-slate-50">
//       {/* HEADER */}

//       <header className="border-b border-slate-200 bg-white">
//         <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
//           <div>
//             <Link
//               to="/water-assessment"
//               className="text-xs font-bold uppercase tracking-[0.18em] text-[#2FA8E1]"
//             >
//               MOEWR Jubaland
//             </Link>

//             <h1 className="mt-1 text-xl font-bold text-slate-900">
//               Water Assessment Portal
//             </h1>
//           </div>

//           <div className="flex items-center gap-4">
//             <div className="hidden text-right sm:block">
//               <p className="text-sm font-semibold text-slate-900">
//                 {user?.name ||
//                   "Assessment Staff"}
//               </p>

//               <p className="text-xs text-slate-500">
//                 Water Assessor
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={logout}
//               className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
//             >
//               Logout
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* MAIN */}

//       <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
//         {/* TOP NAVIGATION */}

//         <div className="flex flex-wrap items-center justify-between gap-3">
//           <Link
//             to="/water-assessment/sources"
//             className="text-sm font-semibold text-[#2FA8E1]"
//           >
//             ← Water Sources
//           </Link>

//           <div className="text-right">
//             <p className="text-xs text-slate-500">
//               Selected Source
//             </p>

//             <p className="text-sm font-bold text-slate-900">
//               {selectedTitle}
//             </p>
//           </div>
//         </div>

//         {/* TITLE */}

//         <section className="mt-6">
//           <p className="text-sm font-semibold text-[#2FA8E1]">
//             New Field Assessment
//           </p>

//           <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
//             {point.waterPointCode ||
//               "Water Source"}
//           </h2>

//           <p className="mt-2 text-sm text-slate-600">
//             {point.waterPointName ||
//               point.villageOrSite ||
//               enumLabel(point.waterSourceType)}
//           </p>
//         </section>

//         {/* PROGRESS */}

//         <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//           <StepProgress
//             currentStep={currentStep}
//           />
//         </section>

//         {/* FORM */}

//         <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
//           {currentStep === 1 && (
//             <StepOne
//               form={form}
//               change={change}
//               errors={errors}
//               point={point}
//             />
//           )}

//           {currentStep === 2 && (
//             <StepTwo point={point} />
//           )}

//           {currentStep === 3 && (
//             <StepThree point={point} />
//           )}

//           {currentStep === 4 && (
//             <StepFour
//               form={form}
//               change={change}
//               errors={errors}
//               point={point}
//             />
//           )}

//           {currentStep === 5 && (
//             <StepFive
//               form={form}
//               change={change}
//               errors={errors}
//             />
//           )}

//           {currentStep === 6 && (
//             <StepSix
//               form={form}
//               change={change}
//               errors={errors}
//             />
//           )}

//           {currentStep === 7 && (
//             <StepSeven
//               form={form}
//               change={change}
//               errors={errors}
//             />
//           )}

//           {currentStep === 8 && (
//             <StepEight
//               form={form}
//               point={point}
//               saving={saving}
//               submitError={submitError}
//               onSubmit={saveAssessment}
//               goToStep={goToStep}
//             />
//           )}

//           {/* BOTTOM NAVIGATION */}

//           <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
//             <div>
//               {currentStep > 1 && (
//                 <button
//                   type="button"
//                   disabled={saving}
//                   onClick={previousStep}
//                   className="w-full rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 sm:w-auto"
//                 >
//                   ← Previous
//                 </button>
//               )}
//             </div>

//             <div className="flex flex-col gap-2 sm:flex-row">
//               <Link
//                 to="/water-assessment/sources"
//                 className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
//               >
//                 Cancel
//               </Link>

//               {currentStep < 8 && (
//                 <button
//                   type="button"
//                   onClick={nextStep}
//                   className="rounded-xl bg-[#2FA8E1] px-6 py-2.5 text-sm font-semibold text-white hover:brightness-95"
//                 >
//                   Save & Continue →
//                 </button>
//               )}

//               {currentStep === 8 && (
//                 <button
//                   type="button"
//                   disabled={saving}
//                   onClick={saveAssessment}
//                   className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {saving
//                     ? "Saving Assessment..."
//                     : "Save Assessment"}
//                 </button>
//               )}
//             </div>
//           </div>
//         </section>
//       </main>
//     </div>
//   );
// }



import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";

import { waterRegistryApi as api } from "../services/waterRegistryApi";
import { clearAuth, getCurrentUser } from "../lib/auth";

/* ==========================================================================
   STEPS
========================================================================== */

const STEPS = [
  { number: 1, title: "Basic Information" },
  { number: 2, title: "Location & GIS" },
  { number: 3, title: "Implementation Details" },
  { number: 4, title: "Technical Details & Beneficiaries" },
  { number: 5, title: "Flood Risk Assessment" },
  { number: 6, title: "Risk Scoring" },
  { number: 7, title: "Mitigation & Action Plan" },
  { number: 8, title: "Review & Save" },
];

/* ==========================================================================
   OPTIONS
========================================================================== */

const STATUS_OPTIONS = [
  { value: "FUNCTIONAL", label: "Functional" },
  { value: "PARTIALLY_FUNCTIONAL", label: "Partially Functional" },
  { value: "NON_FUNCTIONAL", label: "Non-Functional" },
  { value: "UNDER_MAINTENANCE", label: "Under Maintenance" },
  { value: "ABANDONED", label: "Abandoned" },
  { value: "UNKNOWN", label: "Unknown" },
];

// const WATER_QUALITY_OPTIONS = [
//   { value: "SAFE", label: "Safe" },
//   { value: "UNSAFE", label: "Unsafe" },
//   { value: "UNKNOWN", label: "Unknown" },
// ];
const WATER_QUALITY_OPTIONS = [
  { value: "FRESH", label: "Fresh" },
  { value: "BRACKISH", label: "Brackish" },
  { value: "SALINE", label: "Saline" },
  { value: "UNKNOWN", label: "Unknown" },
];

const YIELD_UNITS = [
  { value: "M3_PER_HOUR", label: "m³/hour" },
  { value: "LITERS_PER_SECOND", label: "Litres/second" },
  { value: "LITERS_PER_MINUTE", label: "Litres/minute" },
];

const CHLORINATION_OPTIONS = [
  { value: "CHLORINATED", label: "Chlorinated" },
  { value: "NOT_CHLORINATED", label: "Not Chlorinated" },
  { value: "NOT_REQUIRED", label: "Not Required" },
  { value: "UNKNOWN", label: "Unknown" },
];

const MANAGEMENT_OPTIONS = [
  { value: "GOVERNMENT", label: "Government" },
  {
    value: "COMMUNITY_WATER_COMMITTEE",
    label: "Community Water Committee",
  },
  { value: "PRIVATE_OPERATOR", label: "Private Operator" },
  { value: "NGO", label: "NGO" },
  { value: "INSTITUTION", label: "Institution" },
  { value: "OTHER", label: "Other" },
  { value: "UNKNOWN", label: "Unknown" },
];

const FLOOD_IMPACT_OPTIONS = [
  { value: "NO_IMPACT", label: "No Impact" },
  { value: "MINOR_IMPACT", label: "Minor Impact" },
  { value: "MODERATE_IMPACT", label: "Moderate Impact" },
  { value: "MAJOR_IMPACT", label: "Major Impact" },
  { value: "SEVERE_IMPACT", label: "Severe Impact" },
  { value: "UNKNOWN", label: "Unknown" },
];

const FLOOD_EXPOSURE_OPTIONS = [
  { value: "NONE", label: "None" },
  { value: "LOW", label: "Low" },
  { value: "MODERATE", label: "Moderate" },
  { value: "HIGH", label: "High" },
  { value: "VERY_HIGH", label: "Very High" },
  { value: "UNKNOWN", label: "Unknown" },
];

const RISK_LEVEL_OPTIONS = [
  { value: "LOW", label: "Low" },
  { value: "MODERATE", label: "Moderate" },
  { value: "HIGH", label: "High" },
  { value: "VERY_HIGH", label: "Very High" },
  { value: "UNKNOWN", label: "Unknown" },
];

const STRUCTURAL_CONDITION_OPTIONS = [
  { value: "GOOD", label: "Good" },
  { value: "FAIR", label: "Fair" },
  { value: "POOR", label: "Poor" },
  { value: "CRITICAL", label: "Critical" },
  { value: "UNKNOWN", label: "Unknown" },
];

const YES_NO_UNKNOWN_OPTIONS = [
  { value: "YES", label: "Yes" },
  { value: "NO", label: "No" },
  { value: "UNKNOWN", label: "Unknown" },
];

const RISK_SCALE = [
  { value: "1", label: "1 — Very Low" },
  { value: "2", label: "2 — Low" },
  { value: "3", label: "3 — Moderate" },
  { value: "4", label: "4 — High" },
  { value: "5", label: "5 — Very High" },
];

const ACTION_PRIORITY_OPTIONS = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
  { value: "URGENT", label: "Urgent" },
];

const ACTION_STATUS_OPTIONS = [
  { value: "NOT_STARTED", label: "Not Started" },
  { value: "PLANNED", label: "Planned" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "COMPLETED", label: "Completed" },
  { value: "ON_HOLD", label: "On Hold" },
];

/* ==========================================================================
   INITIAL FORM
========================================================================== */

const INITIAL_FORM = {
  // STEP 1
  assessmentDate: "",
  status: "",
  managementType: "",
  managementOperatorName: "",

  // STEP 4
  yieldValue: "",
  yieldUnit: "",
  storageAvailableM3: "",
  waterQuality: "",
  chlorinationStatus: "",
  estimatedHouseholdsServed: "",
  estimatedPopulationServed: "",
  maintenanceRequired: false,

  // STEP 5
  floodImpact2023: "",
  floodDamageDisruption2023: "",
  currentFloodExposure: "",
  distanceToRiverWadiDrainageM: "",
  accessRisk: "",
  contaminationRisk: "",
  structuralProtectionCondition: "",
  alternativeWaterSourceAvailable: "",
  alternativeSourceDistanceKm: "",
  criticalFacilitiesSettlementsServed: "",

  // STEP 6
  likelihood: "",
  impact: "",

  // STEP 7
  recommendedImmediateAction: "",
  preFloodMitigationRequired: "",
  actionPriority: "",
  responsibleFocalAgency: "",
  targetCompletionDate: "",
  estimatedCostUSD: "",
  actionStatus: "",
};

/* ==========================================================================
   HELPERS
========================================================================== */

function today() {
  return new Date().toISOString().slice(0, 10);
}

function enumLabel(value) {
  if (!value) return "—";

  return String(value)
    .toLowerCase()
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getName(value) {
  if (!value) return "—";

  if (typeof value === "string") return value;

  return value.name || value.title || value.label || "—";
}

function displayValue(value) {
  if (value === true) return "Yes";
  if (value === false) return "No";
  if (value === "" || value === null || value === undefined) return "—";

  return value;
}


function formValue(value) {
  if (value === null || value === undefined) return "";
  return String(value);
}

function dateInputValue(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value).slice(0, 10);
  }

  return date.toISOString().slice(0, 10);
}

function assessmentToForm(assessment) {
  return {
    ...INITIAL_FORM,

    // A re-assessment is a NEW historical record,
    // so use today's date instead of copying the old assessment date.
    assessmentDate: today(),

    status: formValue(assessment?.status),
    managementType: formValue(assessment?.managementType),
    managementOperatorName: formValue(
      assessment?.managementOperatorName,
    ),

    yieldValue: formValue(assessment?.yieldValue),
    yieldUnit: formValue(assessment?.yieldUnit),
    storageAvailableM3: formValue(
      assessment?.storageAvailableM3,
    ),
    waterQuality: formValue(assessment?.waterQuality),
    chlorinationStatus: formValue(
      assessment?.chlorinationStatus,
    ),
    estimatedHouseholdsServed: formValue(
      assessment?.estimatedHouseholdsServed,
    ),
    estimatedPopulationServed: formValue(
      assessment?.estimatedPopulationServed,
    ),
    maintenanceRequired: Boolean(
      assessment?.maintenanceRequired,
    ),

    floodImpact2023: formValue(
      assessment?.floodImpact2023,
    ),
    floodDamageDisruption2023: formValue(
      assessment?.floodDamageDisruption2023,
    ),
    currentFloodExposure: formValue(
      assessment?.currentFloodExposure,
    ),
    distanceToRiverWadiDrainageM: formValue(
      assessment?.distanceToRiverWadiDrainageM,
    ),
    accessRisk: formValue(assessment?.accessRisk),
    contaminationRisk: formValue(
      assessment?.contaminationRisk,
    ),
    structuralProtectionCondition: formValue(
      assessment?.structuralProtectionCondition,
    ),
    alternativeWaterSourceAvailable: formValue(
      assessment?.alternativeWaterSourceAvailable,
    ),
    alternativeSourceDistanceKm: formValue(
      assessment?.alternativeSourceDistanceKm,
    ),
    criticalFacilitiesSettlementsServed: formValue(
      assessment?.criticalFacilitiesSettlementsServed,
    ),

    likelihood: formValue(assessment?.likelihood),
    impact: formValue(assessment?.impact),

    recommendedImmediateAction: formValue(
      assessment?.recommendedImmediateAction,
    ),
    preFloodMitigationRequired: formValue(
      assessment?.preFloodMitigationRequired,
    ),
    actionPriority: formValue(
      assessment?.actionPriority,
    ),
    responsibleFocalAgency: formValue(
      assessment?.responsibleFocalAgency,
    ),
    targetCompletionDate: dateInputValue(
      assessment?.targetCompletionDate,
    ),
    estimatedCostUSD: formValue(
      assessment?.estimatedCostUSD,
    ),
    actionStatus: formValue(
      assessment?.actionStatus,
    ),
  };
}

function calculateRisk(likelihood, impact) {
  const l = Number(likelihood);
  const i = Number(impact);

  if (
    !Number.isInteger(l) ||
    !Number.isInteger(i) ||
    l < 1 ||
    l > 5 ||
    i < 1 ||
    i > 5
  ) {
    return {
      score: null,
      category: "",
    };
  }

  const score = l * i;

  let category = "LOW";

  if (score >= 17) {
    category = "CRITICAL";
  } else if (score >= 10) {
    category = "HIGH";
  } else if (score >= 5) {
    category = "MODERATE";
  }

  return {
    score,
    category,
  };
}

/* ==========================================================================
   FIELD COMPONENTS
========================================================================== */

function Field({
  label,
  required = false,
  help,
  error,
  ...props
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}

        {required && <span className="ml-1 text-red-600">*</span>}
      </label>

      <input
        {...props}
        className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition ${
          error
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
            : "border-slate-300 focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100"
        }`}
      />

      {help && !error && (
        <p className="mt-1.5 text-xs leading-5 text-slate-500">
          {help}
        </p>
      )}

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  label,
  options,
  placeholder = "Select",
  required = false,
  help,
  error,
  ...props
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}

        {required && <span className="ml-1 text-red-600">*</span>}
      </label>

      <select
        {...props}
        className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition ${
          error
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
            : "border-slate-300 focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100"
        }`}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      {help && !error && (
        <p className="mt-1.5 text-xs leading-5 text-slate-500">
          {help}
        </p>
      )}

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function TextareaField({
  label,
  value,
  onChange,
  placeholder,
  help,
  error,
  required = false,
  rows = 4,
  maxLength = 5000,
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}

        {required && <span className="ml-1 text-red-600">*</span>}
      </label>

      <textarea
        rows={rows}
        maxLength={maxLength}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none transition ${
          error
            ? "border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100"
            : "border-slate-300 focus:border-[#2FA8E1] focus:ring-2 focus:ring-sky-100"
        }`}
      />

      {help && !error && (
        <p className="mt-1.5 text-xs leading-5 text-slate-500">
          {help}
        </p>
      )}

      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function ReadOnlyField({ label, value }) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-slate-600">
        {label}
      </p>

      <div className="min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-700">
        {displayValue(value)}
      </div>
    </div>
  );
}

/* ==========================================================================
   SECTION / PROGRESS COMPONENTS
========================================================================== */

function SectionTitle({
  step,
  title,
  description,
}) {
  return (
    <div className="border-b border-slate-200 pb-5">
      <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2FA8E1]">
        Step {step} of 8
      </p>

      <h2 className="mt-1 text-2xl font-bold text-slate-900">
        {title}
      </h2>

      {description && (
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}

function StepProgress({ currentStep }) {
  return (
    <div className="overflow-x-auto">
      <div className="flex min-w-[920px] items-start gap-2">
        {STEPS.map((step) => {
          const completed = step.number < currentStep;
          const active = step.number === currentStep;

          return (
            <div
              key={step.number}
              className="flex min-w-[105px] flex-1 items-start"
            >
              <div className="w-full">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                    completed
                      ? "bg-emerald-600 text-white"
                      : active
                        ? "bg-[#2FA8E1] text-white"
                        : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {completed ? "✓" : step.number}
                </div>

                <p
                  className={`mt-2 text-xs font-semibold leading-4 ${
                    active
                      ? "text-[#2FA8E1]"
                      : completed
                        ? "text-emerald-700"
                        : "text-slate-500"
                  }`}
                >
                  {step.title}
                </p>
              </div>

              {step.number < 8 && (
                <div
                  className={`mt-4 h-[2px] min-w-4 flex-1 ${
                    completed
                      ? "bg-emerald-500"
                      : "bg-slate-200"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================================
   STEP 1 — BASIC INFORMATION
========================================================================== */

function StepOne({
  form,
  change,
  errors,
  point,
}) {
  return (
    <>
      <SectionTitle
        step={1}
        title="Basic Information"
        description="Confirm the selected Water Source and record the basic information for this field assessment."
      />

      <div className="mt-6 rounded-xl border border-sky-100 bg-sky-50 p-4">
        <p className="text-xs font-bold uppercase tracking-wide text-sky-700">
          Selected Water Source
        </p>

        <div className="mt-3 grid gap-4 md:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">
              Water Source Code
            </p>

            <p className="mt-1 font-bold text-slate-900">
              {point.waterPointCode || "—"}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Water Source Name
            </p>

            <p className="mt-1 font-bold text-slate-900">
              {point.waterPointName ||
                point.villageOrSite ||
                "—"}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-500">
              Source Type
            </p>

            <p className="mt-1 font-bold text-slate-900">
              {enumLabel(point.waterSourceType)}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Field
          label="Assessment Date"
          type="date"
          required
          max={today()}
          value={form.assessmentDate}
          error={errors.assessmentDate}
          onChange={(e) =>
            change("assessmentDate", e.target.value)
          }
        />

        <SelectField
          label="Current Operational Status"
          required
          options={STATUS_OPTIONS}
          value={form.status}
          error={errors.status}
          onChange={(e) =>
            change("status", e.target.value)
          }
        />

        <SelectField
          label="Management Type"
          options={MANAGEMENT_OPTIONS}
          value={form.managementType}
          error={errors.managementType}
          onChange={(e) =>
            change("managementType", e.target.value)
          }
        />

        <Field
          label="Management / Operator Name"
          type="text"
          maxLength={300}
          placeholder="e.g. Community Water Committee"
          value={form.managementOperatorName}
          error={errors.managementOperatorName}
          onChange={(e) =>
            change(
              "managementOperatorName",
              e.target.value,
            )
          }
        />
      </div>
    </>
  );
}

/* ==========================================================================
   STEP 2 — LOCATION & GIS
========================================================================== */

function StepTwo({ point }) {
  const latitude =
    point.latitude ??
    point.coordinates?.latitude ??
    point.location?.coordinates?.[1] ??
    "—";

  const longitude =
    point.longitude ??
    point.coordinates?.longitude ??
    point.location?.coordinates?.[0] ??
    "—";

  return (
    <>
      <SectionTitle
        step={2}
        title="Location & GIS"
        description="Review the registered geographical location of the selected Water Source."
      />

      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm font-semibold text-amber-900">
          Registry Information
        </p>

        <p className="mt-1 text-xs leading-5 text-amber-800">
          Location information is read-only during
          assessment. Changes to the master Water Source
          must be made through the Water Source Registry.
        </p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <ReadOnlyField
          label="Region"
          value={getName(point.region)}
        />

        <ReadOnlyField
          label="District"
          value={getName(point.district)}
        />

        <ReadOnlyField
          label="Village / Settlement"
          value={
            point.villageOrSite ||
            point.village ||
            "—"
          }
        />

        <ReadOnlyField
          label="Latitude"
          value={latitude}
        />

        <ReadOnlyField
          label="Longitude"
          value={longitude}
        />

        <ReadOnlyField
          label="Water Source Type"
          value={enumLabel(point.waterSourceType)}
        />
      </div>
    </>
  );
}

/* ==========================================================================
   STEP 3 — IMPLEMENTATION DETAILS
========================================================================== */

function StepThree({ point }) {
  return (
    <>
      <SectionTitle
        step={3}
        title="Implementation Details"
        description="Review the implementation and infrastructure information stored in the Water Source Registry."
      />

      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm font-semibold text-amber-900">
          Master Water Source Information
        </p>

        <p className="mt-1 text-xs leading-5 text-amber-800">
          These details belong to the master Water Source
          profile and are not overwritten by this
          assessment.
        </p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <ReadOnlyField
          label="Implementing Organization"
          value={
            point.implementingOrganization ||
            point.implementationOrganization ||
            point.implementingOrg ||
            "—"
          }
        />

        <ReadOnlyField
          label="Project / Programme"
          value={
            point.projectName ||
            point.project ||
            point.programmeName ||
            "—"
          }
        />

        <ReadOnlyField
          label="Implementation Year"
          value={
            point.implementationYear ||
            point.yearImplemented ||
            "—"
          }
        />

        <ReadOnlyField
          label="Current Registry Status"
          value={enumLabel(point.status)}
        />

        <ReadOnlyField
          label="Power Source"
          value={enumLabel(point.powerSource)}
        />

        <ReadOnlyField
          label="Pump Type"
          value={enumLabel(point.pumpType)}
        />
      </div>
    </>
  );
}

/* ==========================================================================
   STEP 4 — TECHNICAL DETAILS & BENEFICIARIES
========================================================================== */

function StepFour({
  form,
  change,
  errors,
  point,
}) {
  return (
    <>
      <SectionTitle
        step={4}
        title="Technical Details & Beneficiaries"
        description="Record current technical conditions, production capacity, water quality and beneficiaries observed during this assessment."
      />

      <div className="mt-6">
        <h3 className="text-base font-bold text-slate-900">
          Registered Technical Information
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          These values come from the Water Source master
          profile.
        </p>

        <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <ReadOnlyField
            label="Water Source Type"
            value={enumLabel(point.waterSourceType)}
          />

          <ReadOnlyField
            label="Depth"
            value={
              point.depthM !== undefined &&
              point.depthM !== null
                ? `${point.depthM} m`
                : point.depth || "—"
            }
          />

          <ReadOnlyField
            label="Pump Type"
            value={enumLabel(point.pumpType)}
          />

          <ReadOnlyField
            label="Power Source"
            value={enumLabel(point.powerSource)}
          />
        </div>
      </div>

      <div className="my-7 border-t border-slate-200" />

      <div>
        <h3 className="text-base font-bold text-slate-900">
          Current Assessment Snapshot
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          These values become part of this historical
          assessment record.
        </p>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field
            label="Current Yield / Capacity"
            type="number"
            min="0"
            step="any"
            placeholder="Enter current yield"
            value={form.yieldValue}
            error={errors.yieldValue}
            onChange={(e) =>
              change("yieldValue", e.target.value)
            }
          />

          <SelectField
            label="Yield Unit"
            options={YIELD_UNITS}
            value={form.yieldUnit}
            error={errors.yieldUnit}
            onChange={(e) =>
              change("yieldUnit", e.target.value)
            }
            help="Required when Current Yield / Capacity is entered."
          />

          <Field
            label="Storage Available (m³)"
            type="number"
            min="0"
            step="any"
            placeholder="Enter available storage"
            value={form.storageAvailableM3}
            error={errors.storageAvailableM3}
            onChange={(e) =>
              change(
                "storageAvailableM3",
                e.target.value,
              )
            }
          />

          <SelectField
            label="Water Quality"
            options={WATER_QUALITY_OPTIONS}
            value={form.waterQuality}
            error={errors.waterQuality}
            onChange={(e) =>
              change("waterQuality", e.target.value)
            }
          />

          <SelectField
            label="Chlorination Status"
            options={CHLORINATION_OPTIONS}
            value={form.chlorinationStatus}
            error={errors.chlorinationStatus}
            onChange={(e) =>
              change(
                "chlorinationStatus",
                e.target.value,
              )
            }
          />

          <div>
            <p className="mb-2 text-sm font-semibold text-slate-700">
              Maintenance
            </p>

            <label className="flex min-h-[42px] cursor-pointer items-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-2.5">
              <input
                type="checkbox"
                checked={form.maintenanceRequired}
                onChange={(e) =>
                  change(
                    "maintenanceRequired",
                    e.target.checked,
                  )
                }
                className="h-4 w-4"
              />

              <span className="text-sm font-semibold text-slate-700">
                Maintenance Required
              </span>
            </label>
          </div>

          <Field
            label="Estimated Households Served"
            type="number"
            min="0"
            step="1"
            placeholder="Number of households"
            value={form.estimatedHouseholdsServed}
            error={errors.estimatedHouseholdsServed}
            onChange={(e) =>
              change(
                "estimatedHouseholdsServed",
                e.target.value,
              )
            }
          />

          <Field
            label="Estimated Population Served"
            type="number"
            min="0"
            step="1"
            placeholder="Estimated population"
            value={form.estimatedPopulationServed}
            error={errors.estimatedPopulationServed}
            onChange={(e) =>
              change(
                "estimatedPopulationServed",
                e.target.value,
              )
            }
          />
        </div>
      </div>
    </>
  );
}

/* ==========================================================================
   STEP 5 — FLOOD RISK
========================================================================== */

function StepFive({
  form,
  change,
  errors,
}) {
  const alternativeAvailable =
    form.alternativeWaterSourceAvailable === "YES";

  return (
    <>
      <SectionTitle
        step={5}
        title="Flood Risk Assessment"
        description="Record historical flood impacts, current exposure, access and contamination risks, structural protection and alternative water supply."
      />

      <div className="mt-6">
        <h3 className="text-base font-bold text-slate-900">
          Historical Flood Impact
        </h3>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <SelectField
            label="Historical Flood Impact"
            options={FLOOD_IMPACT_OPTIONS}
            value={form.floodImpact2023}
            error={errors.floodImpact2023}
            onChange={(e) =>
              change(
                "floodImpact2023",
                e.target.value,
              )
            }
          />

          <div className="md:col-span-2">
            <TextareaField
              label="Historical Flood Damage / Service Disruption"
              value={form.floodDamageDisruption2023}
              error={errors.floodDamageDisruption2023}
              placeholder="Describe previous flood damage, downtime, access problems, contamination or service disruption..."
              onChange={(e) =>
                change(
                  "floodDamageDisruption2023",
                  e.target.value,
                )
              }
            />
          </div>
        </div>
      </div>

      <div className="my-7 border-t border-slate-200" />

      <div>
        <h3 className="text-base font-bold text-slate-900">
          Current Flood Exposure
        </h3>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <SelectField
            label="Current Flood Exposure"
            options={FLOOD_EXPOSURE_OPTIONS}
            value={form.currentFloodExposure}
            error={errors.currentFloodExposure}
            onChange={(e) =>
              change(
                "currentFloodExposure",
                e.target.value,
              )
            }
          />

          <Field
            label="Distance to River / Wadi / Drainage (m)"
            type="number"
            min="0"
            step="any"
            placeholder="Distance in metres"
            value={form.distanceToRiverWadiDrainageM}
            error={errors.distanceToRiverWadiDrainageM}
            onChange={(e) =>
              change(
                "distanceToRiverWadiDrainageM",
                e.target.value,
              )
            }
          />

          <SelectField
            label="Access Risk"
            options={RISK_LEVEL_OPTIONS}
            value={form.accessRisk}
            error={errors.accessRisk}
            onChange={(e) =>
              change("accessRisk", e.target.value)
            }
          />

          <SelectField
            label="Contamination Risk"
            options={RISK_LEVEL_OPTIONS}
            value={form.contaminationRisk}
            error={errors.contaminationRisk}
            onChange={(e) =>
              change(
                "contaminationRisk",
                e.target.value,
              )
            }
          />

          <SelectField
            label="Structural Protection Condition"
            options={STRUCTURAL_CONDITION_OPTIONS}
            value={form.structuralProtectionCondition}
            error={errors.structuralProtectionCondition}
            onChange={(e) =>
              change(
                "structuralProtectionCondition",
                e.target.value,
              )
            }
          />
        </div>
      </div>

      <div className="my-7 border-t border-slate-200" />

      <div>
        <h3 className="text-base font-bold text-slate-900">
          Alternative Water Supply
        </h3>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <SelectField
            label="Alternative Water Source Available"
            options={YES_NO_UNKNOWN_OPTIONS}
            value={form.alternativeWaterSourceAvailable}
            error={errors.alternativeWaterSourceAvailable}
            onChange={(e) => {
              const value = e.target.value;

              change(
                "alternativeWaterSourceAvailable",
                value,
              );

              if (value !== "YES") {
                change(
                  "alternativeSourceDistanceKm",
                  "",
                );
              }
            }}
          />

          {alternativeAvailable && (
            <Field
              label="Alternative Source Distance (km)"
              type="number"
              min="0"
              step="any"
              value={form.alternativeSourceDistanceKm}
              error={errors.alternativeSourceDistanceKm}
              onChange={(e) =>
                change(
                  "alternativeSourceDistanceKm",
                  e.target.value,
                )
              }
              required
            />
          )}

          <div className="md:col-span-2">
            <TextareaField
              label="Critical Facilities / Settlements Served"
              value={
                form.criticalFacilitiesSettlementsServed
              }
              placeholder="Health centres, schools, IDP settlements, villages, markets, etc."
              onChange={(e) =>
                change(
                  "criticalFacilitiesSettlementsServed",
                  e.target.value,
                )
              }
            />
          </div>
        </div>
      </div>
    </>
  );
}

/* ==========================================================================
   STEP 6 — RISK SCORING
========================================================================== */

function StepSix({
  form,
  change,
  errors,
}) {
  const risk = calculateRisk(
    form.likelihood,
    form.impact,
  );

  const styles = {
    LOW:
      "border-emerald-200 bg-emerald-50 text-emerald-800",

    MODERATE:
      "border-amber-200 bg-amber-50 text-amber-800",

    HIGH:
      "border-orange-200 bg-orange-50 text-orange-800",

    CRITICAL:
      "border-red-200 bg-red-50 text-red-800",
  };

  return (
    <>
      <SectionTitle
        step={6}
        title="Risk Scoring"
        description="Select Likelihood and Impact. The displayed score is a preview; the backend independently calculates and stores the authoritative Risk Score and Risk Category."
      />

      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h3 className="font-bold text-slate-900">
          Risk Score = Likelihood × Impact
        </h3>

        <div className="mt-4 grid gap-2 sm:grid-cols-4">
          <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
            1–4 — Low
          </div>

          <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
            5–9 — Moderate
          </div>

          <div className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-orange-800">
            10–16 — High
          </div>

          <div className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-800">
            17–25 — Critical
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <SelectField
          label="Likelihood"
          required
          options={RISK_SCALE}
          value={form.likelihood}
          error={errors.likelihood}
          onChange={(e) =>
            change("likelihood", e.target.value)
          }
        />

        <SelectField
          label="Impact"
          required
          options={RISK_SCALE}
          value={form.impact}
          error={errors.impact}
          onChange={(e) =>
            change("impact", e.target.value)
          }
        />
      </div>

      {!risk.score ? (
        <div className="mt-7 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center">
          <p className="font-semibold text-slate-700">
            Select Likelihood and Impact
          </p>

          <p className="mt-1 text-sm text-slate-500">
            The calculated risk will appear here.
          </p>
        </div>
      ) : (
        <div
          className={`mt-7 rounded-2xl border p-6 ${
            styles[risk.category]
          }`}
        >
          <p className="text-xs font-bold uppercase tracking-wider">
            Risk Preview
          </p>

          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            <div>
              <p className="text-xs opacity-70">
                Calculation
              </p>

              <p className="mt-1 text-xl font-bold">
                {form.likelihood} × {form.impact}
              </p>
            </div>

            <div>
              <p className="text-xs opacity-70">
                Risk Score
              </p>

              <p className="mt-1 text-3xl font-bold">
                {risk.score}
              </p>
            </div>

            <div>
              <p className="text-xs opacity-70">
                Risk Category
              </p>

              <p className="mt-1 text-xl font-bold">
                {enumLabel(risk.category)}
              </p>
            </div>
          </div>

          <p className="mt-5 border-t border-current/10 pt-4 text-xs opacity-75">
            The Risk Score and Risk Category are not
            submitted by the frontend. The server
            recalculates them from Likelihood and Impact.
          </p>
        </div>
      )}
    </>
  );
}

/* ==========================================================================
   STEP 7 — MITIGATION & ACTION PLAN
========================================================================== */

function StepSeven({
  form,
  change,
  errors,
}) {
  return (
    <>
      <SectionTitle
        step={7}
        title="Mitigation & Action Plan"
        description="Record the immediate action, mitigation requirements, priority, responsible agency, cost, target date and implementation status."
      />

      <div className="mt-6">
        <h3 className="text-base font-bold text-slate-900">
          Recommended Actions
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Define what should be done to reduce the
          identified risks and maintain Water Source
          service continuity.
        </p>

        <div className="mt-5 grid gap-5">
          <TextareaField
            label="Recommended Immediate Action"
            value={form.recommendedImmediateAction}
            error={errors.recommendedImmediateAction}
            placeholder="Describe the immediate action required for this Water Source..."
            onChange={(e) =>
              change(
                "recommendedImmediateAction",
                e.target.value,
              )
            }
          />

          <TextareaField
            label="Pre-Flood Mitigation Required"
            value={form.preFloodMitigationRequired}
            error={errors.preFloodMitigationRequired}
            placeholder="Describe the mitigation measures required before future flooding..."
            onChange={(e) =>
              change(
                "preFloodMitigationRequired",
                e.target.value,
              )
            }
          />
        </div>
      </div>

      <div className="my-7 border-t border-slate-200" />

      <div>
        <h3 className="text-base font-bold text-slate-900">
          Action Planning
        </h3>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <SelectField
            label="Action Priority"
            options={ACTION_PRIORITY_OPTIONS}
            value={form.actionPriority}
            error={errors.actionPriority}
            onChange={(e) =>
              change(
                "actionPriority",
                e.target.value,
              )
            }
          />

          <SelectField
            label="Action Status"
            options={ACTION_STATUS_OPTIONS}
            value={form.actionStatus}
            error={errors.actionStatus}
            onChange={(e) =>
              change(
                "actionStatus",
                e.target.value,
              )
            }
          />

          <Field
            label="Responsible Focal Agency"
            type="text"
            maxLength={300}
            placeholder="e.g. MOEWR, District Authority, Partner"
            value={form.responsibleFocalAgency}
            error={errors.responsibleFocalAgency}
            onChange={(e) =>
              change(
                "responsibleFocalAgency",
                e.target.value,
              )
            }
          />

          <Field
            label="Target Completion Date"
            type="date"
            value={form.targetCompletionDate}
            error={errors.targetCompletionDate}
            onChange={(e) =>
              change(
                "targetCompletionDate",
                e.target.value,
              )
            }
            help="A future target date is allowed."
          />

          <Field
            label="Estimated Cost (USD)"
            type="number"
            min="0"
            step="any"
            placeholder="0.00"
            value={form.estimatedCostUSD}
            error={errors.estimatedCostUSD}
            onChange={(e) =>
              change(
                "estimatedCostUSD",
                e.target.value,
              )
            }
          />
        </div>
      </div>

      <div className="mt-7 rounded-xl border border-sky-100 bg-sky-50 p-4">
        <p className="text-sm font-semibold text-sky-900">
          Evidence Upload
        </p>

        <p className="mt-1 text-xs leading-5 text-sky-800">
          Photos and PDF supporting documents will be
          uploaded after the assessment record has been
          created. This ensures every evidence file is
          linked to a valid Assessment ID.
        </p>
      </div>
    </>
  );
}

/* ==========================================================================
   REVIEW COMPONENTS
========================================================================== */

function ReviewItem({
  label,
  value,
  enumValue = false,
}) {
  const finalValue =
    enumValue && value
      ? enumLabel(value)
      : displayValue(value);

  return (
    <div className="border-b border-slate-100 py-3 last:border-b-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </dt>

      <dd className="mt-1 whitespace-pre-wrap text-sm font-medium text-slate-800">
        {finalValue}
      </dd>
    </div>
  );
}

function ReviewSection({
  title,
  step,
  children,
  goToStep,
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
        <h3 className="font-bold text-slate-900">
          {title}
        </h3>

        <button
          type="button"
          onClick={() => goToStep(step)}
          className="text-sm font-semibold text-[#2FA8E1]"
        >
          Edit
        </button>
      </div>

      <dl className="px-5">
        {children}
      </dl>
    </section>
  );
}

/* ==========================================================================
   STEP 8 — REVIEW & SAVE
========================================================================== */

function StepEight({
  form,
  point,
  saving,
  submitError,
  onSubmit,
  goToStep,
  isReassess = false,
}) {
  const risk = calculateRisk(
    form.likelihood,
    form.impact,
  );

  return (
    <>
      <SectionTitle
        step={8}
        title="Review & Save"
        description={
          isReassess
            ? "Review the updated condition before saving. Saving creates a new historical assessment and keeps the previous assessment unchanged."
            : "Review the complete assessment before saving. Once saved, this assessment becomes part of the permanent historical record for the selected Water Source."
        }
      />

      <div className="mt-6 rounded-xl border border-sky-200 bg-sky-50 p-5">
        <p className="text-sm font-bold text-sky-900">
          Water Source
        </p>

        <div className="mt-3 grid gap-4 md:grid-cols-4">
          <div>
            <p className="text-xs text-sky-700">
              Code
            </p>

            <p className="mt-1 font-bold text-slate-900">
              {point.waterPointCode || "—"}
            </p>
          </div>

          <div>
            <p className="text-xs text-sky-700">
              Name
            </p>

            <p className="mt-1 font-bold text-slate-900">
              {point.waterPointName ||
                point.villageOrSite ||
                "—"}
            </p>
          </div>

          <div>
            <p className="text-xs text-sky-700">
              Type
            </p>

            <p className="mt-1 font-bold text-slate-900">
              {enumLabel(point.waterSourceType)}
            </p>
          </div>

          <div>
            <p className="text-xs text-sky-700">
              Location
            </p>

            <p className="mt-1 font-bold text-slate-900">
              {getName(point.district)},{" "}
              {getName(point.region)}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <ReviewSection
          title="Basic Information"
          step={1}
          goToStep={goToStep}
        >
          <ReviewItem
            label="Assessment Date"
            value={form.assessmentDate}
          />

          <ReviewItem
            label="Operational Status"
            value={form.status}
            enumValue
          />

          <ReviewItem
            label="Management Type"
            value={form.managementType}
            enumValue
          />

          <ReviewItem
            label="Management / Operator"
            value={form.managementOperatorName}
          />
        </ReviewSection>

        <ReviewSection
          title="Technical & Beneficiaries"
          step={4}
          goToStep={goToStep}
        >
          <ReviewItem
            label="Current Yield"
            value={
              form.yieldValue
                ? `${form.yieldValue} ${enumLabel(
                    form.yieldUnit,
                  )}`
                : "—"
            }
          />

          <ReviewItem
            label="Storage Available"
            value={
              form.storageAvailableM3 !== ""
                ? `${form.storageAvailableM3} m³`
                : "—"
            }
          />

          <ReviewItem
            label="Water Quality"
            value={form.waterQuality}
            enumValue
          />

          <ReviewItem
            label="Chlorination"
            value={form.chlorinationStatus}
            enumValue
          />

          <ReviewItem
            label="Maintenance Required"
            value={form.maintenanceRequired}
          />

          <ReviewItem
            label="Estimated Households"
            value={form.estimatedHouseholdsServed}
          />

          <ReviewItem
            label="Estimated Population"
            value={form.estimatedPopulationServed}
          />
        </ReviewSection>

        <ReviewSection
          title="Flood Risk Assessment"
          step={5}
          goToStep={goToStep}
        >
          <ReviewItem
            label="Historical Flood Impact"
            value={form.floodImpact2023}
            enumValue
          />

          <ReviewItem
            label="Historical Flood Damage / Disruption"
            value={form.floodDamageDisruption2023}
          />

          <ReviewItem
            label="Current Flood Exposure"
            value={form.currentFloodExposure}
            enumValue
          />

          <ReviewItem
            label="Distance to River / Wadi / Drainage"
            value={
              form.distanceToRiverWadiDrainageM !== ""
                ? `${form.distanceToRiverWadiDrainageM} m`
                : "—"
            }
          />

          <ReviewItem
            label="Access Risk"
            value={form.accessRisk}
            enumValue
          />

          <ReviewItem
            label="Contamination Risk"
            value={form.contaminationRisk}
            enumValue
          />

          <ReviewItem
            label="Structural Protection"
            value={form.structuralProtectionCondition}
            enumValue
          />

          <ReviewItem
            label="Alternative Source Available"
            value={form.alternativeWaterSourceAvailable}
            enumValue
          />

          <ReviewItem
            label="Alternative Source Distance"
            value={
              form.alternativeSourceDistanceKm !== ""
                ? `${form.alternativeSourceDistanceKm} km`
                : "—"
            }
          />

          <ReviewItem
            label="Critical Facilities / Settlements"
            value={
              form.criticalFacilitiesSettlementsServed
            }
          />
        </ReviewSection>

        <ReviewSection
          title="Risk Scoring"
          step={6}
          goToStep={goToStep}
        >
          <ReviewItem
            label="Likelihood"
            value={form.likelihood}
          />

          <ReviewItem
            label="Impact"
            value={form.impact}
          />

          <ReviewItem
            label="Risk Score Preview"
            value={risk.score}
          />

          <ReviewItem
            label="Risk Category Preview"
            value={risk.category}
            enumValue
          />
        </ReviewSection>

        <div className="lg:col-span-2">
          <ReviewSection
            title="Mitigation & Action Plan"
            step={7}
            goToStep={goToStep}
          >
            <ReviewItem
              label="Recommended Immediate Action"
              value={form.recommendedImmediateAction}
            />

            <ReviewItem
              label="Pre-Flood Mitigation Required"
              value={form.preFloodMitigationRequired}
            />

            <ReviewItem
              label="Action Priority"
              value={form.actionPriority}
              enumValue
            />

            <ReviewItem
              label="Responsible Focal Agency"
              value={form.responsibleFocalAgency}
            />

            <ReviewItem
              label="Target Completion Date"
              value={form.targetCompletionDate}
            />

            <ReviewItem
              label="Estimated Cost USD"
              value={
                form.estimatedCostUSD !== ""
                  ? `$${Number(
                      form.estimatedCostUSD,
                    ).toLocaleString()}`
                  : "—"
              }
            />

            <ReviewItem
              label="Action Status"
              value={form.actionStatus}
              enumValue
            />
          </ReviewSection>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
        <p className="font-bold text-amber-900">
          Before Saving
        </p>

        <p className="mt-2 text-sm leading-6 text-amber-800">
          Confirm that the assessment information is
          correct. Saving creates a new historical
          assessment; it does not overwrite previous
          assessments.
        </p>
      </div>

      {submitError && (
        <div
          className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4"
          role="alert"
        >
          <p className="font-semibold text-red-800">
            Assessment could not be saved.
          </p>

          <p className="mt-1 text-sm text-red-700">
            {submitError}
          </p>
        </div>
      )}

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          disabled={saving}
          onClick={onSubmit}
          className="rounded-xl bg-emerald-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving
            ? "Saving Assessment..."
            : isReassess
              ? "Save Re-Assessment"
              : "Save Assessment"}
        </button>
      </div>
    </>
  );
}

/* ==========================================================================
   MAIN PAGE
========================================================================== */

export default function NewAssessment() {
  const { waterPointId } = useParams();

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const isReassess =
    searchParams.get("mode") === "reassess";

  const user = getCurrentUser();

  const [point, setPoint] = useState(null);

  const [
    previousAssessment,
    setPreviousAssessment,
  ] = useState(null);

  const [loading, setLoading] = useState(true);

  const [loadError, setLoadError] = useState("");

  const [currentStep, setCurrentStep] =
    useState(1);

  const [form, setForm] =
    useState(INITIAL_FORM);

  const [errors, setErrors] =
    useState({});

  const [saving, setSaving] =
    useState(false);

  const [submitError, setSubmitError] =
    useState("");

  /* ========================================================================
     LOAD WATER SOURCE + OPTIONAL LATEST ASSESSMENT
  ======================================================================== */

  useEffect(() => {
    const controller = new AbortController();

    let active = true;

    async function loadPage() {
      setLoading(true);
      setLoadError("");
      setPreviousAssessment(null);

      try {
        const pointResponse =
          await api.getWaterPoint(
            waterPointId,
            controller.signal,
          );

        if (!active) return;

        const selectedPoint =
          pointResponse?.data ||
          pointResponse;

        if (!selectedPoint?._id) {
          throw new Error(
            "Water Source could not be found.",
          );
        }

        setPoint(selectedPoint);

        /*
         * RE-ASSESSMENT MODE
         *
         * Load the latest historical assessment and use it
         * only as a pre-filled starting point.
         *
         * We DO NOT update or overwrite that old record.
         */
        if (isReassess) {
          const latestResponse =
            await api.getLatestAssessment(
              waterPointId,
              controller.signal,
            );

          if (!active) return;

          const latest =
            latestResponse?.data?.assessment ||
            latestResponse?.data ||
            latestResponse?.assessment ||
            latestResponse ||
            null;

          if (!latest?._id) {
            throw new Error(
              "No previous assessment was found for this Water Source.",
            );
          }

          setPreviousAssessment(latest);

          setForm(
            assessmentToForm(latest),
          );
        } else {
          /*
           * FIRST ASSESSMENT
           *
           * Keep a fresh form. Set today's date for convenience.
           */
          setForm({
            ...INITIAL_FORM,
            assessmentDate: today(),
          });
        }
      } catch (error) {
        if (
          active &&
          !controller.signal.aborted
        ) {
          setLoadError(
            error?.message ||
              "Unable to load Water Source.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (!waterPointId) {
      setLoadError(
        "Water Source ID is missing.",
      );

      setLoading(false);

      return () => {};
    }

    loadPage();

    return () => {
      active = false;
      controller.abort();
    };
  }, [waterPointId, isReassess]);

  /* ========================================================================
     FIELD CHANGE
  ======================================================================== */

  function change(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = {
        ...current,
      };

      delete next[field];

      return next;
    });

    setSubmitError("");
  }

  /* ========================================================================
     VALIDATION
  ======================================================================== */

  function validateStep(step) {
    const nextErrors = {};

    if (step === 1) {
      if (!form.assessmentDate) {
        nextErrors.assessmentDate =
          "Assessment date is required.";
      }

      if (
        form.assessmentDate &&
        form.assessmentDate > today()
      ) {
        nextErrors.assessmentDate =
          "Assessment date cannot be in the future.";
      }

      if (!form.status) {
        nextErrors.status =
          "Operational status is required.";
      }
    }

    if (step === 4) {
      if (
        form.yieldValue !== "" &&
        Number(form.yieldValue) < 0
      ) {
        nextErrors.yieldValue =
          "Yield cannot be negative.";
      }

      if (
        form.yieldValue !== "" &&
        !form.yieldUnit
      ) {
        nextErrors.yieldUnit =
          "Select a yield unit.";
      }

      if (
        form.storageAvailableM3 !== "" &&
        Number(form.storageAvailableM3) < 0
      ) {
        nextErrors.storageAvailableM3 =
          "Storage cannot be negative.";
      }

      if (
        form.estimatedHouseholdsServed !== "" &&
        Number(form.estimatedHouseholdsServed) < 0
      ) {
        nextErrors.estimatedHouseholdsServed =
          "Households cannot be negative.";
      }

      if (
        form.estimatedPopulationServed !== "" &&
        Number(form.estimatedPopulationServed) < 0
      ) {
        nextErrors.estimatedPopulationServed =
          "Population cannot be negative.";
      }
    }

    if (step === 5) {
      if (
        form.distanceToRiverWadiDrainageM !== "" &&
        Number(
          form.distanceToRiverWadiDrainageM,
        ) < 0
      ) {
        nextErrors.distanceToRiverWadiDrainageM =
          "Distance cannot be negative.";
      }

      if (
        form.alternativeWaterSourceAvailable ===
          "YES" &&
        form.alternativeSourceDistanceKm === ""
      ) {
        nextErrors.alternativeSourceDistanceKm =
          "Alternative Source Distance is required.";
      }

      if (
        form.alternativeSourceDistanceKm !== "" &&
        Number(
          form.alternativeSourceDistanceKm,
        ) < 0
      ) {
        nextErrors.alternativeSourceDistanceKm =
          "Distance cannot be negative.";
      }
    }

    if (step === 6) {
      const likelihood = Number(
        form.likelihood,
      );

      const impact = Number(form.impact);

      if (
        !Number.isInteger(likelihood) ||
        likelihood < 1 ||
        likelihood > 5
      ) {
        nextErrors.likelihood =
          "Likelihood is required and must be between 1 and 5.";
      }

      if (
        !Number.isInteger(impact) ||
        impact < 1 ||
        impact > 5
      ) {
        nextErrors.impact =
          "Impact is required and must be between 1 and 5.";
      }
    }

    if (step === 7) {
      if (
        form.estimatedCostUSD !== "" &&
        Number(form.estimatedCostUSD) < 0
      ) {
        nextErrors.estimatedCostUSD =
          "Estimated cost cannot be negative.";
      }
    }

    setErrors(nextErrors);

    return (
      Object.keys(nextErrors).length === 0
    );
  }

  /* ========================================================================
     VALIDATE ALL BEFORE SUBMISSION
  ======================================================================== */

  function validateAll() {
    for (const step of [
      1,
      4,
      5,
      6,
      7,
    ]) {
      if (!validateStep(step)) {
        setCurrentStep(step);

        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });

        return false;
      }
    }

    return true;
  }

  /* ========================================================================
     NAVIGATION
  ======================================================================== */

  function nextStep() {
    if (!validateStep(currentStep)) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

      return;
    }

    setCurrentStep((step) =>
      Math.min(8, step + 1),
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function previousStep() {
    setErrors({});
    setSubmitError("");

    setCurrentStep((step) =>
      Math.max(1, step - 1),
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function goToStep(step) {
    setErrors({});
    setSubmitError("");

    setCurrentStep(step);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  /* ========================================================================
     BUILD BACKEND PAYLOAD
  ======================================================================== */

  function buildPayload() {
    const payload = {};

    const numericFields = new Set([
      "yieldValue",
      "storageAvailableM3",
      "estimatedHouseholdsServed",
      "estimatedPopulationServed",
      "distanceToRiverWadiDrainageM",
      "alternativeSourceDistanceKm",
      "likelihood",
      "impact",
      "estimatedCostUSD",
    ]);

    Object.entries(form).forEach(
      ([key, value]) => {
        /*
         * Keep boolean values such as
         * maintenanceRequired.
         */
        if (typeof value === "boolean") {
          payload[key] = value;
          return;
        }

        /*
         * Do not send empty optional fields.
         */
        if (
          value === "" ||
          value === null ||
          value === undefined
        ) {
          return;
        }

        /*
         * Convert numeric fields to numbers.
         */
        if (numericFields.has(key)) {
          payload[key] = Number(value);
          return;
        }

        payload[key] = value;
      },
    );

    /*
     * SECURITY / DATA INTEGRITY:
     *
     * Never send riskScore or riskCategory.
     * Backend calculates both.
     */

    delete payload.riskScore;
    delete payload.riskCategory;

    /*
     * Conditional backend rule:
     *
     * Alternative distance is only valid
     * when alternative source = YES.
     */

    if (
      payload.alternativeWaterSourceAvailable !==
      "YES"
    ) {
      delete payload.alternativeSourceDistanceKm;
    }

    return payload;
  }

  /* ========================================================================
     SAVE ASSESSMENT
  ======================================================================== */

  async function saveAssessment() {
    if (saving) return;

    setSubmitError("");

    if (!validateAll()) {
      return;
    }

    setSaving(true);

    try {
      const payload = buildPayload();

      /*
       * FIRST ASSESSMENT and RE-ASSESSMENT both use POST.
       *
       * This intentionally creates a NEW historical assessment.
       * The previous assessment is never overwritten.
       */
      const response =
        await api.createAssessment(
          waterPointId,
          payload,
        );

      const assessment =
        response?.data || response;

      const assessmentId =
        assessment?._id ||
        assessment?.id;

      /*
       * Assessment created successfully.
       *
       * Evidence upload comes next.
       */

      if (assessmentId) {
        navigate(
          `/water-assessment/assessment/${assessmentId}`,
          {
            replace: true,
          },
        );

        return;
      }

      /*
       * Fallback until details route is built.
       */

      navigate(
        "/water-assessment/mine",
        {
          replace: true,
        },
      );
    } catch (error) {
      /*
       * Backend validation fields.
       */

      if (
        error?.fields &&
        Object.keys(error.fields).length
      ) {
        setErrors(error.fields);
      }

      setSubmitError(
        error?.message ||
          "Unable to save the assessment. Please review the information and try again.",
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } finally {
      setSaving(false);
    }
  }

  /* ========================================================================
     LOGOUT
  ======================================================================== */

  function logout() {
    clearAuth();

    navigate("/AdminLogin", {
      replace: true,
    });
  }

  /* ========================================================================
     SELECTED SOURCE
  ======================================================================== */

  const selectedTitle = useMemo(() => {
    if (!point) return "";

    return (
      point.waterPointCode ||
      point.waterPointName ||
      point.villageOrSite ||
      "Water Source"
    );
  }, [point]);

  /* ========================================================================
     LOADING
  ======================================================================== */

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="rounded-2xl border border-slate-200 bg-white px-8 py-7 text-center shadow-sm">
          <p className="font-semibold text-slate-800">
            Loading Water Source...
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Preparing assessment form.
          </p>
        </div>
      </div>
    );
  }

  /* ========================================================================
     LOAD ERROR
  ======================================================================== */

  if (loadError || !point) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-lg rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">
            Unable to Start Assessment
          </h1>

          <p className="mt-2 text-sm text-red-700">
            {loadError ||
              "Water Source not found."}
          </p>

          <Link
            to="/water-assessment/sources"
            className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Back to Water Sources
          </Link>
        </div>
      </div>
    );
  }

  /* ========================================================================
     PAGE
  ======================================================================== */

  return (
    <div className="min-h-screen bg-slate-50">
      {/* HEADER */}

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <Link
              to="/water-assessment"
              className="text-xs font-bold uppercase tracking-[0.18em] text-[#2FA8E1]"
            >
              MOEWR Jubaland
            </Link>

            <h1 className="mt-1 text-xl font-bold text-slate-900">
              Water Assessment Portal
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-900">
                {user?.name ||
                  "Assessment Staff"}
              </p>

              <p className="text-xs text-slate-500">
                Water Assessor
              </p>
            </div>

            <button
              type="button"
              onClick={logout}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* TOP NAVIGATION */}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/water-assessment/sources"
            className="text-sm font-semibold text-[#2FA8E1]"
          >
            ← Water Sources
          </Link>

          <div className="text-right">
            <p className="text-xs text-slate-500">
              Selected Source
            </p>

            <p className="text-sm font-bold text-slate-900">
              {selectedTitle}
            </p>
          </div>
        </div>

        {/* TITLE */}

        <section className="mt-6">
          <p className="text-sm font-semibold text-[#2FA8E1]">
            {isReassess
              ? "Re-Assessment / Update Condition"
              : "New Field Assessment"}
          </p>

          <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            {point.waterPointCode ||
              "Water Source"}
          </h2>

          <p className="mt-2 text-sm text-slate-600">
            {point.waterPointName ||
              point.villageOrSite ||
              enumLabel(point.waterSourceType)}
          </p>
        </section>

        {isReassess && previousAssessment && (
          <section className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <span className="text-lg font-bold">↻</span>
              </div>

              <div>
                <p className="font-bold text-amber-900">
                  Re-Assessment Mode
                </p>

                <p className="mt-1 text-sm leading-6 text-amber-800">
                  The latest assessment has been loaded into the form.
                  Change only the information that has changed. When you save,
                  the system creates a new assessment record and keeps the
                  previous assessment in history.
                </p>

                <p className="mt-2 text-xs font-semibold text-amber-700">
                  Previous assessment date:{" "}
                  {dateInputValue(
                    previousAssessment.assessmentDate ||
                      previousAssessment.createdAt,
                  ) || "—"}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* PROGRESS */}

        <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <StepProgress
            currentStep={currentStep}
          />
        </section>

        {/* FORM */}

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          {currentStep === 1 && (
            <StepOne
              form={form}
              change={change}
              errors={errors}
              point={point}
            />
          )}

          {currentStep === 2 && (
            <StepTwo point={point} />
          )}

          {currentStep === 3 && (
            <StepThree point={point} />
          )}

          {currentStep === 4 && (
            <StepFour
              form={form}
              change={change}
              errors={errors}
              point={point}
            />
          )}

          {currentStep === 5 && (
            <StepFive
              form={form}
              change={change}
              errors={errors}
            />
          )}

          {currentStep === 6 && (
            <StepSix
              form={form}
              change={change}
              errors={errors}
            />
          )}

          {currentStep === 7 && (
            <StepSeven
              form={form}
              change={change}
              errors={errors}
            />
          )}

          {currentStep === 8 && (
            <StepEight
              form={form}
              point={point}
              saving={saving}
              submitError={submitError}
              onSubmit={saveAssessment}
              goToStep={goToStep}
              isReassess={isReassess}
            />
          )}

          {/* BOTTOM NAVIGATION */}

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {currentStep > 1 && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={previousStep}
                  className="w-full rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 sm:w-auto"
                >
                  ← Previous
                </button>
              )}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                to="/water-assessment/sources"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </Link>

              {currentStep < 8 && (
                <button
                  type="button"
                  onClick={nextStep}
                  className="rounded-xl bg-[#2FA8E1] px-6 py-2.5 text-sm font-semibold text-white hover:brightness-95"
                >
                  Save & Continue →
                </button>
              )}

              {currentStep === 8 && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={saveAssessment}
                  className="rounded-xl bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving Assessment..."
                    : isReassess
                      ? "Save Re-Assessment"
                      : "Save Assessment"}
                </button>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}



