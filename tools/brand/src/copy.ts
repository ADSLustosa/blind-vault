// Textos dos visuais, por idioma. Os caracteres precisam existir nas fontes
// embutidas (Latin-1 e "–"); o teste confere.

export type RoomId = "web" | "core" | "model" | "delivery";
export type SurfaceId = "api" | "postgres" | "lab";
export type NodeId = RoomId | SurfaceId;

export interface Post {
  title: string;
  who: string;
  items: string[];
}

export interface Copy {
  banner: {
    file: string;
    tagline: [string, string];
    typed: string;
    seen: string;
    log: string;
    attacks: [string, string, string];
    refused: string;
    wall: string;
    desc: string;
  };
  flow: {
    sheet: string;
    title: string;
    desc: string;
    base: Post;
    enemy: Post;
    gate: Post;
    opened: string;
    refused: string;
    valid: string;
    tampered: string;
    lab: { title: string; text: string };
  };
  arch: {
    sheet: string;
    title: string;
    desc: string;
    surface: string;
    bunker: string;
    door: string;
    built: string;
    planned: string;
    stage: string;
    stages: string;
    nodes: Record<NodeId, { tech: string; title: string; detail: string }>;
  };
}

export const copy: Record<"en" | "pt-BR", Copy> = {
  en: {
    banner: {
      file: "FILE 02 / ZERO-KNOWLEDGE PASSWORD VAULT",
      tagline: [
        "The guard outside may be the enemy.",
        "So he guards it blind.",
      ],
      typed: "YOU TYPE",
      seen: "SERVER SEES",
      log: "ATTACK LOG",
      attacks: ["Weaken the key", "Swap two logins", "Delete in silence"],
      refused: "REFUSED",
      wall: "SECTOR 02",
      desc: "blind-vault is a password vault that treats its own server as the enemy. A steel vault door with cipher rings holds against three attacks: weakening the key, swapping logins and deleting one in silence. All are refused.",
    },
    flow: {
      sheet: "FIELD MAP 02-A",
      title: "Every password crosses enemy territory",
      desc: "A field map in three positions. At home base, your device locks each login using the master password and a device key. The sealed crate crosses enemy territory, the server, which stores it but has no password and no key. At the checkpoint, your device inspects what comes back: a valid crate is opened, a tampered one is refused. In the attack lab, the visitor commands the enemy server.",
      base: {
        title: "HOME BASE",
        who: "your device locks it",
        items: ["master password", "+ device key", "sealed crate"],
      },
      enemy: {
        title: "ENEMY TERRITORY",
        who: "the server stores it",
        items: ["sees sealed crates", "has no password", "has no key"],
      },
      gate: {
        title: "CHECKPOINT",
        who: "your device inspects it",
        items: ["seal intact?", "right place?", "on the signed list?"],
      },
      opened: "OPENED",
      refused: "REFUSED",
      valid: "valid crate",
      tampered: "tampered crate",
      lab: {
        title: "WAR GAMES: THE ATTACK LAB",
        text: "You command the enemy server. Pick an attack and try to get past the checkpoint.",
      },
    },
    arch: {
      sheet: "SECTION PLAN 02-B",
      title: "Secrets stay underground",
      desc: "Cutaway of a bunker. On the surface, in hostile territory, are the NestJS API, the PostgreSQL database and the attack lab. Underground, on the user's device, are four rooms: the vault app, the cipher room, the local password model and the delivery inspection. A blast door separates them and only sealed data passes. Each part shows whether it is built or which roadmap stage delivers it.",
      surface: "SURFACE: HOSTILE SERVER",
      bunker: "UNDERGROUND: YOUR DEVICE",
      door: "ONLY SEALED DATA PASSES",
      built: "BUILT",
      planned: "planned",
      stage: "STAGE",
      stages: "STAGES",
      nodes: {
        api: { tech: "NestJS", title: "API", detail: "sign-in by challenge" },
        postgres: {
          tech: "PostgreSQL",
          title: "Storage",
          detail: "sealed data only",
        },
        lab: {
          tech: "Attack Lab",
          title: "Hostile server",
          detail: "lies on purpose",
        },
        web: { tech: "React", title: "Command room", detail: "the vault app" },
        core: {
          tech: "vault-core",
          title: "Cipher room",
          detail: "keys, seals, signed list",
        },
        model: {
          tech: "Local AI",
          title: "Recon room",
          detail: "spots weak passwords",
        },
        delivery: {
          tech: "Build check",
          title: "Inspection",
          detail: "site matches the source",
        },
      },
    },
  },
  "pt-BR": {
    banner: {
      file: "DOSSIÊ 02 / COFRE DE SENHAS ZERO-KNOWLEDGE",
      tagline: [
        "O guarda lá fora pode ser o inimigo.",
        "Por isso, ele guarda às cegas.",
      ],
      typed: "VOCÊ DIGITA",
      seen: "SERVIDOR VÊ",
      log: "ATAQUES",
      attacks: [
        "Enfraquecer a chave",
        "Trocar dois logins",
        "Apagar em silêncio",
      ],
      refused: "RECUSADO",
      wall: "SETOR 02",
      desc: "O blind-vault é um cofre de senhas que trata o próprio servidor como inimigo. Uma porta de aço com anéis de cifra resiste a três ataques: enfraquecer a chave, trocar logins de lugar e apagar um deles em silêncio. Todos são recusados.",
    },
    flow: {
      sheet: "MAPA DE CAMPO 02-A",
      title: "Toda senha cruza território inimigo",
      desc: "Um mapa de campo com três posições. Na base, o seu aparelho tranca cada login com a senha mestra e uma chave do aparelho. A caixa lacrada cruza o território inimigo, o servidor, que a guarda mas não tem senha nem chave. No posto de controle, o seu aparelho inspeciona o que volta: a caixa válida é aberta, a adulterada é recusada. No laboratório de ataques, o visitante comanda o servidor inimigo.",
      base: {
        title: "BASE",
        who: "seu aparelho tranca",
        items: ["senha mestra", "+ chave do aparelho", "caixa lacrada"],
      },
      enemy: {
        title: "TERRITÓRIO INIMIGO",
        who: "o servidor guarda",
        items: ["só vê caixas lacradas", "não tem a senha", "não tem a chave"],
      },
      gate: {
        title: "POSTO DE CONTROLE",
        who: "seu aparelho inspeciona",
        items: ["lacre intacto?", "lugar certo?", "na lista assinada?"],
      },
      opened: "ABERTA",
      refused: "RECUSADA",
      valid: "caixa válida",
      tampered: "caixa adulterada",
      lab: {
        title: "JOGOS DE GUERRA: O ATTACK LAB",
        text: "Você comanda o servidor inimigo. Escolha um ataque e tente passar pelo posto.",
      },
    },
    arch: {
      sheet: "PLANTA EM CORTE 02-B",
      title: "Os segredos ficam no subsolo",
      desc: "Corte de um bunker. Na superfície, em território hostil, ficam a API NestJS, o banco PostgreSQL e o laboratório de ataques. No subsolo, no aparelho do usuário, há quatro salas: o aplicativo do cofre, a sala de cifras, o modelo local de senhas e a inspeção da entrega. Uma porta blindada separa os dois lados e só dados lacrados passam. Cada parte mostra se está pronta ou qual etapa do roadmap a entrega.",
      surface: "SUPERFÍCIE: SERVIDOR HOSTIL",
      bunker: "SUBSOLO: SEU APARELHO",
      door: "SÓ PASSAM DADOS LACRADOS",
      built: "PRONTO",
      planned: "planejado",
      stage: "ETAPA",
      stages: "ETAPAS",
      nodes: {
        api: { tech: "NestJS", title: "API", detail: "login por desafio" },
        postgres: {
          tech: "PostgreSQL",
          title: "Depósito",
          detail: "só dados lacrados",
        },
        lab: {
          tech: "Attack Lab",
          title: "Servidor hostil",
          detail: "mente de propósito",
        },
        web: {
          tech: "React",
          title: "Sala de comando",
          detail: "o aplicativo do cofre",
        },
        core: {
          tech: "vault-core",
          title: "Sala de cifras",
          detail: "chaves, lacres, lista",
        },
        model: {
          tech: "IA local",
          title: "Reconhecimento",
          detail: "aponta senhas fracas",
        },
        delivery: {
          tech: "Prova do build",
          title: "Inspeção",
          detail: "site igual ao código",
        },
      },
    },
  },
};
