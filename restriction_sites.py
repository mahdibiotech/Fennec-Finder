#!/usr/bin/env python3
import argparse

# -------------------------------
# 1. Fonctions de base
# -------------------------------

def read_fasta(filepath):
    """Lit un fichier FASTA et retourne la séquence ADN sous forme de chaîne."""
    seq = ""
    with open(filepath, "r") as f:
        for line in f:
            line = line.strip()
            if not line.startswith(">"):
                seq += line.upper()
    return seq

def complement(base):
    """Retourne le complément d'une base."""
    comp = {'A': 'T', 'T': 'A', 'G': 'C', 'C': 'G'}
    return comp.get(base, base)

def reverse_complement(seq):
    """Retourne le complément inversé d'une séquence."""
    return "".join(complement(b) for b in reversed(seq))

def is_reverse_palindrome(seq):
    """Teste si une séquence est un reverse palindrome."""
    return seq == reverse_complement(seq)

# -------------------------------
# 2. Recherche des sites
# -------------------------------

def find_sites(sequence, min_len=4, max_len=12):
    """Retourne la liste des sites de restriction putatifs trouvés."""
    results = []
    for i in range(len(sequence)):
        for l in range(min_len, max_len + 1):
            frag = sequence[i:i + l]
            if len(frag) == l and is_reverse_palindrome(frag):
                results.append((i + 1, l, frag))
    return results

# -------------------------------
# 3. Options supplémentaires
# -------------------------------

def remove_subsites(sites):
    """Supprime les sous-sites qui partagent le même centre."""
    filtered = []
    centers = set()
    for pos, length, seq in sites:
        center = pos + (length - 1) / 2
        if center not in centers:
            centers.add(center)
            filtered.append((pos, length, seq))
    return filtered

def count_occurrences(sites):
    """Compte combien de fois chaque séquence apparaît."""
    occ = {}
    for pos, length, seq in sites:
        occ[seq] = occ.get(seq, []) + [pos]
    return occ

# -------------------------------
# 4. Programme principal
# -------------------------------

def main():
    parser = argparse.ArgumentParser(description="Recherche de sites de restriction putatifs")
    parser.add_argument("fasta", help="Fichier FASTA à analyser")
    parser.add_argument("--min", type=int, default=4, help="Longueur minimale (défaut 4)")
    parser.add_argument("--max", type=int, default=12, help="Longueur maximale (défaut 12)")
    parser.add_argument("--no-subsites", action="store_true", help="Supprimer les sous-sites")
    parser.add_argument("--occurrences", action="store_true", help="Afficher le nombre d’occurrences")
    parser.add_argument("-c", "--condensed", action="store_true", help="Affichage condensé")
    args = parser.parse_args()

    seq = read_fasta(args.fasta)
    sites = find_sites(seq, args.min, args.max)

    if args.no_subsites:
        sites = remove_subsites(sites)

    if args.occurrences or args.condensed:
        occ = count_occurrences(sites)
        if args.condensed:
            for seqk in sorted(occ.keys()):
                length = len(seqk)
                print(f"{length} {seqk} {len(occ[seqk])} [ {', '.join(map(str, occ[seqk]))} ]")
        else:
            for pos, length, seqk in sites:
                print(f"{pos} {length} {seqk} {len(occ[seqk])}")
    else:
        for pos, length, seqk in sites:
            print(f"{pos} {length} {seqk}")

if __name__ == "__main__":
    main()
