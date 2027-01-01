import * as XLSX from "xlsx";
import * as fs from "fs";
import { createClient } from "@sanity/client";

const TOKEN = process.argv[2];
const FILE = process.argv[3] || "energy_products_CMS.xlsx";
if (!TOKEN) { console.error("Token missing"); process.exit(1); }

const client = createClient({ projectId:"kokl0hfk", dataset:"production", apiVersion:"2024-01-01", useCdn:false, token:TOKEN });
const buf = fs.readFileSync(FILE);
const wb = XLSX.read(buf, { type: "buffer" });
const rowsOf = (n) => wb.Sheets[n] ? XLSX.utils.sheet_to_json(wb.Sheets[n], {defval:""}) : [];

const str  = v => { const s = String(v ?? "").trim(); return s || undefined; };
const num  = v => { const s = String(v ?? "").trim(); if (!s) return undefined; const n = Number(s); return isNaN(n) ? s : n; };
const bool = v => { const s = String(v ?? "").trim(); if (!s) return undefined; return s.toUpperCase() === "TRUE"; };
const list = v => { const s = String(v ?? "").trim(); if (!s) return undefined; return s.split(";").map(x => x.trim()).filter(Boolean); };

const CAT = { solar_module:"pv_module", pv_module:"pv_module", solar_tracker:"solar_tracker", wind_turbine:"wind_turbine", bess:"bess", structure:"structure" };

const SPECS = {
  pv_module: { key:"pv_specs", bools:["half_cut","bifacial"], lists:["resistance"],
    nums:["power_min","power_max","efficiency_max","cell_count","bifaciality","measure_tolerance","noct","tc_pmax","tc_voc","tc_isc","temp_min","temp_max","max_system_voltage","max_fuse","length","width","depth","weight","cable_section","warranty_product","warranty_power","degradation_y1","degradation_annual","power_end","modules_per_box","modules_per_container"],
    keys:["power_min","power_max","efficiency_max","cell_tech","cell_count","half_cut","bifacial","bifaciality","power_tolerance","measure_tolerance","noct","tc_pmax","tc_voc","tc_isc","temp_min","temp_max","max_system_voltage","max_fuse","length","width","depth","weight","front_glass","back_glass","frame","junction_box","cable_section","cable_length","connector","resistance","warranty_product","warranty_power","degradation_y1","degradation_annual","power_end","modules_per_box","modules_per_container","claim_bifacial_gain","claim_lcoe"] },
  solar_tracker: { key:"tracker_specs", lists:["foundations","power_supply"],
    nums:["modules_max","tracking_range","slope_ns","slope_ew","slope_between_posts","gcr_min","wind_design","altitude_max","temp_min","temp_max","motor_energy","warranty_structure","warranty_components","claim_torsion","claim_bending","claim_wind","claim_yield"],
    keys:["tracker_type","configuration","modules_max","tracking_range","drive","module_type","foundations","pile_section","attachment","slope_ns","slope_ew","slope_between_posts","gcr_min","wind_design","loads","material","coating","controller","ip","algorithm","wind_control","anemometer","night_stow","communication","altitude_max","temp_min","temp_max","sensor","motor_energy","power_supply","warranty_structure","warranty_components","claim_torsion","claim_bending","claim_wind","claim_yield"] },
  wind_turbine: { key:"turbine_specs",
    nums:["rated_power","cut_in","cut_out","rated_wind","max_wind_10min","design_life","operational_life","altitude_max","temp_min","temp_max","temp_min_cold","sound_power","nominal_voltage","rotor_diameter","swept_area","converter_voltage"],
    keys:["rated_power","design_class","cut_in","cut_out","rated_wind","max_wind_10min","design_life","operational_life","altitude_max","temp_min","temp_max","temp_min_cold","sound_power","grid_frequency","nominal_voltage","rotor_diameter","swept_area","pitch","generator","converter","converter_voltage","converter_frequency","transformer","mv_voltage","gearbox","tower_type","hub_heights","power_curve","aep"] },
  bess: { key:"storage_specs", lists:["fire_options","protocols"],
    nums:["energy_nominal","energy_usable","power_rated","c_rate","rte","dod","cell_voltage","cell_capacity","duration_min","duration_max","voltage_min","voltage_max","cycle_life","width","height","depth","weight","temp_min","temp_max","derating_above","altitude_max","cell_delta_t","noise","noise_option","warranty","claim_density","claim_aux"],
    keys:["energy_nominal","energy_usable","power_rated","c_rate","rte","dod","chemistry","cell_voltage","cell_capacity","configuration","duration_min","duration_max","voltage_min","voltage_max","cycle_life","width","height","depth","weight","ip_container","ip_module","temp_min","temp_max","derating_above","altitude_max","humidity","cooling","cell_delta_t","anticorrosion","noise","noise_option","fire_safety","fire_options","nfpa","seismic","protocols","layouts","architecture","warranty","claim_density","claim_aux"] },
  structure: { key:"structure_specs", lists:["panel_orientation","design_standards","used_in_systems"],
    nums:["wind_load_ms","snow_load_kn_m2","warranty_years","max_span_mm","structure_weight_kg_m2","length_mm","width_mm","thickness_mm","weight_kg","load_capacity_kn","torque_nm"],
    keys:["structure_level","name_fa","name_en","installation_location","mounting_angle","wind_load_ms","snow_load_kn_m2","panel_orientation","design_standards","profile_material","fastener_material","warranty_years","compatible_module_frame_mm","max_span_mm","structure_weight_kg_m2","model_code_part","material_part","surface_treatment","used_in_systems","length_mm","width_mm","thickness_mm","weight_kg","load_capacity_kn","torque_nm"] },
};

function buildDoc(row) {
  const pid = str(row.product_id); if (!pid) return null;
  const category = CAT[str(row.category)] || str(row.category); if (!category) return null;
  const doc = { _type:"product", _id:pid, product_id:pid, category,
    energy_type:str(row.energy_type), brand:str(row.brand), manufacturer:str(row.manufacturer),
    product_name: str(row.product_name) || str(row.name_fa) || pid,
    model_code:str(row.model_code), product_status: str(row.product_status) || "active",
    summary_fa:str(row.summary_fa), summary_en:str(row.summary_en), description_fa:str(row.description_fa),
    applications:list(row.applications), limitations:str(row.limitations),
    slug:{ _type:"slug", current: str(row.slug) || pid },
    seo_title:str(row.seo_title), meta_description:str(row.meta_description), h1:str(row.h1),
    image_alt:str(row.image_alt), datasheet_version:str(row.datasheet_version),
    certificates:list(row.certificates), reviewed_by:str(row.reviewed_by) };
  const cfg = SPECS[category];
  if (cfg) {
    const spec = {};
    for (const k of cfg.keys) {
      let v;
      if (cfg.bools && cfg.bools.includes(k)) v = bool(row[k]);
      else if (cfg.lists && cfg.lists.includes(k)) v = list(row[k]);
      else if (cfg.nums && cfg.nums.includes(k)) v = num(row[k]);
      else v = str(row[k]);
      if (v !== undefined) spec[k] = v;
    }
    if (Object.keys(spec).length) doc[cfg.key] = spec;
  }
  return JSON.parse(JSON.stringify(doc));
}

(async () => {
  const docs = [];
  for (const sheet of ["IMPORT_panel","IMPORT_tracker","IMPORT_turbine","IMPORT_storage","structure_systems","structure_parts"])
    for (const r of rowsOf(sheet)) { const d = buildDoc(r); if (d) docs.push(d); }
  const vSheet = Object.keys(wb.Sheets).find(n => n.includes("واریانت"));
  if (vSheet) {
    const variants = rowsOf(vSheet).filter(r => str(r.model_code)).map(r => ({
      model_code:str(r.model_code), pmax_stc:num(r.pmax_stc), vmpp_stc:num(r.vmpp_stc), impp_stc:num(r.impp_stc),
      voc_stc:num(r.voc_stc), isc_stc:num(r.isc_stc), efficiency:num(r.efficiency) }));
    const pv = docs.find(d => d.category === "pv_module");
    if (pv && variants.length) { pv.pv_specs = pv.pv_specs || {}; pv.pv_specs.variants = variants; }
  }
  if (!docs.length) { console.log("No rows found"); return; }
  console.log("Importing", docs.length, "products...");
  for (const d of docs) { await client.createOrReplace(d); console.log("OK", d._id, "·", d.product_name); }
  console.log("Done.");
})().catch(e => { console.error(e.message); process.exit(1); });
