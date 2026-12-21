#!/usr/bin/env python3
"""
Universe of Legends TCG - Rename Card_Images to FIT-XXX / FIT-XXX-01 codes.
Usage:
  python rename_to_fit_codes.py [--dir path/to/Card_Images] [--dry-run]
"""
import argparse
import os

RENAME_MAP = {
    "Unit_008": "FIT-001",
    "Unit_011": "FIT-002",
    "Unit_015": "FIT-003",
    "Unit_016": "FIT-004",
    "Unit_018": "FIT-005",
    "Unit_019": "FIT-006",
    "Unit_021": "FIT-007",
    "Unit_023": "FIT-008",
    "Unit_024": "FIT-009",
    "Unit_025": "FIT-010",
    "Unit_026": "FIT-011",
    "Unit_028": "FIT-012",
    "Unit_043": "FIT-013",
    "Unit_044": "FIT-014",
    "Unit_046": "FIT-015",
    "Unit_051": "FIT-016",
    "Unit_055": "FIT-017",
    "Unit_058": "FIT-018",
    "Unit_060": "FIT-019",
    "Unit_062": "FIT-020",
    "Unit_063": "FIT-021",
    "Unit_065": "FIT-022",
    "Unit_068": "FIT-023",
    "Unit_071": "FIT-024",
    "Unit_072": "FIT-025",
    "Unit_061": "FIT-026",
    "Unit_045": "FIT-027",
    "Unit_002": "FIT-028",
    "Unit_003": "FIT-029",
    "Unit_004": "FIT-030",
    "Unit_005": "FIT-031",
    "Unit_006": "FIT-032",
    "Unit_007": "FIT-033",
    "Unit_009": "FIT-034",
    "Unit_010": "FIT-035",
    "Unit_012": "FIT-036",
    "Unit_013": "FIT-037",
    "Unit_013_2": "FIT-037-01",
    "Unit_017": "FIT-038",
    "Unit_020": "FIT-039",
    "Unit_022": "FIT-040",
    "Unit_027": "FIT-041",
    "Unit_029": "FIT-042",
    "Unit_001": "FIT-043",
    "Unit_030": "FIT-044",
    "Unit_031_2": "FIT-045",
    "Unit_032": "FIT-046",
    "Unit_033": "FIT-047",
    "Unit_034": "FIT-048",
    "Unit_036": "FIT-049",
    "Unit_037": "FIT-050",
    "Unit_038": "FIT-051",
    "Unit_039": "FIT-052",
    "Unit_040": "FIT-053",
    "Unit_041": "FIT-054",
    "Unit_042": "FIT-055",
    "Unit_047": "FIT-056",
    "Unit_048": "FIT-057",
    "Unit_049": "FIT-058",
    "Unit_052": "FIT-059",
    "Unit_053": "FIT-060",
    "Unit_035": "FIT-061",
    "Unit_056": "FIT-062",
    "Unit_057": "FIT-063",
    "Unit_064": "FIT-064",
    "Unit_066": "FIT-065",
    "Unit_067": "FIT-066",
    "Unit_069": "FIT-067",
    "Unit_070": "FIT-068",
    "Unit_073": "FIT-069",
    "Item_001": "FIT-070",
    "Item_002": "FIT-071",
    "Item_003": "FIT-072",
    "Item_004": "FIT-073",
    "Item_005": "FIT-074",
    "Item_006": "FIT-075",
    "Item_007": "FIT-076",
    "Item_008": "FIT-077",
    "Item_009": "FIT-078",
    "Item_010": "FIT-079",
    "Item_011": "FIT-080",
    "Item_012_2": "FIT-081",
    "Item_013": "FIT-082",
    "Item_014": "FIT-083",
    "Item_015": "FIT-084",
    "Item_016": "FIT-085",
    "Item_017": "FIT-086",
    "Anchor_000": "FIT-087",
    "Anchor_001": "FIT-088",
    "Anchor_002": "FIT-089",
    "Anchor_003": "FIT-090",
    "Anchor_004": "FIT-091",
    "Anchor_005": "FIT-092",
    "Anchor_006": "FIT-093",
    "Anchor_007": "FIT-094",
    "Re_Action_040": "FIT-095",
    "Re_Action_039": "FIT-096",
    "Re_Action_026": "FIT-097",
    "Re_Action_026_2": "FIT-129",
    "Re_Action_003": "FIT-098",
    "Re_Action_005": "FIT-099",
    "Re_Action_006": "FIT-100",
    "Re_Action_008": "FIT-101",
    "Re_Action_009": "FIT-102",
    "Re_Action_010": "FIT-103",
    "Re_Action_011": "FIT-104",
    "Re_Action_012": "FIT-105",
    "Re_Action_013": "FIT-106",
    "Re_Action_015": "FIT-107",
    "Re_Action_016": "FIT-108",
    "Re_Action_017": "FIT-109",
    "Re_Action_020": "FIT-110",
    "Re_Action_022": "FIT-111",
    "Re_Action_023": "FIT-112",
    "Re_Action_027": "FIT-113",
    "Re_Action_028": "FIT-114",
    "Re_Action_029": "FIT-115",
    "Re_Action_031": "FIT-116",
    "Re_Action_034": "FIT-117",
    "Re_Action_035": "FIT-118",
    "Re_Action_036": "FIT-119",
    "Re_Action_038": "FIT-120",
    "Re_Action_002": "FIT-121",
    "Re_Action_004": "FIT-122",
    "Re_Action_007": "FIT-123",
    "Re_Action_014": "FIT-124",
    "Re_Action_018": "FIT-125",
    "Re_Action_019": "FIT-126",
    "Re_Action_021": "FIT-127",
    "Re_Action_024": "FIT-128",
    "Re_Action_030": "FIT-130",
    "Re_Action_032": "FIT-131",
    "Re_Action_033": "FIT-132",
    "Re_Action_037": "FIT-133",
    "Barrier_011": "FIT-134",
    "Barrier_013": "FIT-135",
    "Barrier_014": "FIT-136",
    "Barrier_002": "FIT-137",
    "Barrier_008": "FIT-138",
    "Barrier_001": "FIT-139",
    "Barrier_006": "FIT-140",
    "Barrier_003": "FIT-141",
    "Barrier_010": "FIT-142",
    "Barrier_009": "FIT-143",
    "Barrier_005": "FIT-144",
    "Barrier_007": "FIT-145",
    "Barrier_004": "FIT-146",
    "Barrier_015": "FIT-147",
    "Barrier_012": "FIT-148"
}

def main():
    parser = argparse.ArgumentParser(description="Rename Card_Images files to FIT-XXX codes.")
    parser.add_argument("--dir", default="Card_Images", help="Path to Card_Images folder (default: ./Card_Images)")
    parser.add_argument("--dry-run", action="store_true", help="Preview renames without modifying files")
    args = parser.parse_args()

    if not os.path.isdir(args.dir):
        print(f"Error: Directory '{args.dir}' not found.")
        return

    existing_files = {fn.lower(): fn for fn in os.listdir(args.dir)}
    renamed = 0
    for old_base, new_code in RENAME_MAP.items():
        for ext in [".webp", ".png", ".jpg", ".jpeg"]:
            key = (old_base + ext).lower()
            if key in existing_files:
                actual_name = existing_files[key]
                old_path = os.path.join(args.dir, actual_name)
                new_path = os.path.join(args.dir, new_code + ext)
                if os.path.exists(new_path) and old_path.lower() != new_path.lower():
                    print(f"SKIP (target exists): {actual_name} -> {new_code}{ext}")
                    continue
                print(f"{'[DRY RUN] ' if args.dry_run else ''}{actual_name} -> {new_code}{ext}")
                if not args.dry_run:
                    os.rename(old_path, new_path)
                renamed += 1

    print(f"Done. {'Would rename' if args.dry_run else 'Renamed'} {renamed} file(s).")

if __name__ == "__main__":
    main()
