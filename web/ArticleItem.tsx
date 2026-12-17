// Front (dossier web) : un article de la liste.
// Rôle : afficher le titre et le détail, aimer ou ne plus aimer l'article et copier son lien.
// Notions du cours : interface, union avec null.

import { useState } from "react";
import type { ArticlePreviewOutput } from "../src/presentation/outputs/article-preview.output";
import type { ArticleOutput } from "../src/presentation/outputs/article.output";
import { getArticle, getErrorMessage, likeArticle, unlikeArticle } from "./api";
import { CheckIcon, HeartIcon, LinkIcon } from "./icons";
import { isLiked, removeLike, saveLike } from "./liked-articles";
import { THEME_LABELS } from "./theme-labels";

/** Les données reçues par `ArticleItem`. */
// [COURS] Interface : les données que le composant reçoit de son parent.
interface ArticleItemProps {
  /** L'article à afficher, en version courte. */
  preview: ArticlePreviewOutput;
  /** Appelée après un like ajouté ou retiré, avec l'article mis à jour. */
  onLikeChanged: (article: ArticlePreviewOutput) => void;
}

/**
 * Affiche un article de la liste, avec ses boutons.
 *
 * @param props - L'article et la fonction à appeler après un like.
 * @returns Une ligne de la liste.
 * @remarks La description n'est demandée à l'API qu'à la première ouverture.
 */
export function ArticleItem({ preview, onLikeChanged }: ArticleItemProps) {
  const [open, setOpen] = useState<boolean>(false);
  const [article, setArticle] = useState<ArticleOutput | null>(null);
  const [sendingLike, setSendingLike] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Si l'API a redémarré, les compteurs sont revenus à 0 : on peut alors aimer à nouveau.
  const liked: boolean = preview.likes > 0 && isLiked(preview.url);

  /**
   * Ouvre ou ferme le détail de l'article.
   *
   * @remarks Ne lance pas d'erreur : le message est affiché sous l'article.
   */
  async function toggle(): Promise<void> {
    setOpen(!open);
    // La liste ne contient pas la description : on la demande au premier clic.
    if (!open && article === null) {
      setErrorMessage(null);
      try {
        setArticle(await getArticle(preview.id));
      } catch (error: unknown) {
        setErrorMessage(getErrorMessage(error));
      }
    }
  }

  /**
   * Ajoute le like au premier clic, le retire au deuxième.
   *
   * @remarks
   * Effets de bord : modifie le compteur dans l'API, puis la mémoire du navigateur.
   * Cas limite : si l'API échoue, la mémoire du navigateur n'est pas modifiée.
   */
  async function toggleLike(): Promise<void> {
    setErrorMessage(null);
    setSendingLike(true); // bloque le bouton, pour qu'un double-clic ne compte pas deux fois
    try {
      if (liked) {
        const updated = await unlikeArticle(preview.id);
        removeLike(preview.url);
        onLikeChanged(updated);
      } else {
        const updated = await likeArticle(preview.id);
        saveLike(preview.url);
        onLikeChanged(updated);
      }
    } catch (error: unknown) {
      setErrorMessage(getErrorMessage(error));
    }
    setSendingLike(false);
  }

  /**
   * Copie l'adresse de l'article pour pouvoir l'envoyer à quelqu'un.
   *
   * @remarks
   * Effet de bord : remplace le contenu du presse-papiers.
   * Cas limite : le navigateur peut refuser, un message est alors affiché.
   */
  async function copyLink(): Promise<void> {
    setErrorMessage(null);
    try {
      // Le navigateur met le lien dans le presse-papiers, comme un Ctrl + C.
      await navigator.clipboard.writeText(preview.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // le bouton redevient normal après 2 secondes
    } catch {
      setErrorMessage("Le navigateur a refusé de copier le lien.");
    }
  }

  return (
    <li>
      <button className="title" onClick={toggle} aria-expanded={open}>
        {preview.title}
      </button>

      <div className="actions">
        <span className="theme">{THEME_LABELS[preview.theme]}</span>
        <button
          className={liked ? "like liked" : "like"}
          onClick={toggleLike}
          disabled={sendingLike}
          title={liked ? "Retirer mon like" : undefined}
        >
          <HeartIcon filled={liked} />
          {liked ? "Aimé" : "J'aime"}
          <span className="count">{preview.likes}</span>
        </button>
        <button className={copied ? "share copied" : "share"} onClick={copyLink}>
          {copied ? <CheckIcon /> : <LinkIcon />}
          {copied ? "Lien copié" : "Copier le lien"}
        </button>
      </div>

      {errorMessage !== null && <p className="error">{errorMessage}</p>}

      {open && article !== null && (
        <div className="detail">
          <p className="meta">
            {article.sourceName}, le{" "}
            {new Date(article.publishedAt).toLocaleString("fr-FR", {
              dateStyle: "long",
              timeStyle: "short",
            })}
          </p>
          <p>{article.description}</p>
          <a href={article.url} target="_blank" rel="noreferrer">
            Lire sur le site du média
          </a>
        </div>
      )}
    </li>
  );
}
