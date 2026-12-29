"""Voz de cada personaje: mezcla de voces de Kokoro, velocidad y tono. Las voces española, italiana y portuguesa
son las que mejor dicen los sonidos del griego (r simple, θ, χ, vocales limpias)."""
VOZ = {  # letra: ({voz: peso}, velocidad, tono)
 'N': ({'if_sara': .5, 'ef_dora': .5}, .88, 1),            # narradora
 'Y': ({'ef_dora': .7, 'af_heart': .3}, .88, 1.03),        # tú
 'P': ({'im_nicola': .7, 'em_alex': .3}, .86, .96),        # Filólogo
 'A': ({'em_alex': 1}, .9, 1),                             # Aristón
 'X': ({'pf_dora': .8, 'if_sara': .2}, .9, 1),             # Cloe
 'D': ({'if_sara': .4, 'pm_alex': .6}, .92, 1.12),         # Dión, niño
 'H': ({'ef_dora': .6, 'if_sara': .4}, .92, 1.13),         # Helena, niña
 'L': ({'pm_alex': .6, 'im_nicola': .4}, .88, .97),        # Pablo
 'M': ({'em_santa': .5, 'em_alex': .5}, .92, .98),         # pescadero
 'K': ({'im_nicola': 1}, .9, 1.02),                        # Áquila
 'Q': ({'if_sara': .7, 'pf_dora': .3}, .9, .97),           # Priscila
 'G': ({'pm_santa': .4, 'im_nicola': .6}, .86, .93),       # Galión
 'T': ({'pm_alex': .8, 'em_alex': .2}, .92, 1.05),         # Timoteo
 'U': ({'em_alex': .6, 'im_nicola': .4}, .9, .97),         # Apolo
 'O': ({'pm_alex': .5, 'em_alex': .5}, .92, 1.02),         # Onésimo
 'B': ({'pf_dora': .5, 'ef_dora': .5}, .9, .96),           # Lidia
 'E': ({'em_alex': .7, 'if_sara': .3}, .92, 1.08),         # Eutico
 'I': ({'im_nicola': .8, 'pm_alex': .2}, .86, .94),        # Dionisio
 'S': ({'em_alex': .8, 'pm_santa': .2}, .9, 1.0),          # Cleóbulo
 'C': ({'pm_alex': 1}, .9, .98),                           # Felipe
 'J': ({'im_nicola': .5, 'em_santa': .5}, .86, .95),       # Santiago
 'R': ({'em_alex': .9, 'im_nicola': .1}, .9, .92),         # Lisias
 'F': ({'pm_alex': .3, 'im_nicola': .7}, .88, .96),        # Festo
 'W': ({'pm_santa': .5, 'em_alex': .5}, .84, .92),         # Amonio
 'V': ({'em_alex': .5, 'pm_alex': .5}, .9, .94),           # Julio
}
