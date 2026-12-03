import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react"
import { PageCta } from "../components/PageCta"
import { Reveal } from "../components/Reveal"
import { articles, getArticle } from "../lib/articles"
import { usePageMeta } from "../lib/meta"

export default function InsightArticle() {
  const { slug } = useParams()
  const article = getArticle(slug)
  usePageMeta(article ? `${article.title} | Experibyte` : "Article not found | Experibyte", article ? article.excerpt : "This article could not be found.")

  if (!article) {
    return (
      <main className="min-h-screen bg-background" data-oid="0e087574c8" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
        <section className="mx-auto max-w-[900px] px-ds-lg pb-ds-3xl pt-[10rem] text-center" data-oid="e39349a75d">
          <h1 className="text-foreground t-h1 t-h1--sentence" data-oid="1261ace0a0">Article not found.</h1>
          <Link to="/insights" className="mt-ds-xl inline-flex items-center gap-ds-sm rounded-full bg-foreground px-ds-lg py-ds-md text-card transition-[background-color,color,box-shadow] duration-300 ease-out hover:bg-primary focus-visible:bg-primary t-body" data-oid="70c108c0a1">
            <ArrowLeft className="h-4 w-4" data-oid="388728c0ce" />
            Back to Insights
          </Link>
        </section>
      </main>
    )
  }

  const others = articles.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <main className="min-h-screen bg-background" data-oid="e00ec31fb3" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <section className="relative z-10 pb-ds-2xl pt-[9rem]" data-oid="a7ed21676b">
        <div className="mx-auto max-w-[1100px] px-ds-lg" data-oid="b77b21d7fb">
          <Link to="/insights" className="group inline-flex items-center gap-ds-sm text-muted-foreground transition-colors hover:text-primary t-article-back" data-oid="565087a2c1">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" data-oid="b24ba584d0" />
            All insights
          </Link>
          <div className="mt-ds-xl flex flex-wrap items-center gap-ds-md" data-oid="32c4ae4362">
            <span className="rounded-full bg-primary px-ds-md py-ds-xs text-primary-foreground t-eyebrow-sm" data-oid="a3ecc307e8">{article.eyebrow}</span>
            <span className="inline-flex items-center gap-ds-xs text-muted-foreground t-article-meta" data-oid="1f63bdc08b" data-oid-text-editable="false"><Clock className="h-4 w-4" data-oid="09535b52f1" />{article.readTime} read</span>
          </div>
          <h1 className="mt-ds-lg text-foreground t-h1 t-h1--sentence" data-oid="cedfe5ab48">{article.title}</h1>
          <p className="mt-ds-xl max-w-[820px] text-muted-foreground t-article-dek" data-oid="f3e05ead0e">{article.excerpt}</p>
        </div>
        <div className="mx-auto mt-ds-2xl max-w-[1400px] px-ds-lg" data-oid="434fea24f4">
          <div className="h-[42vh] overflow-hidden rounded-[2rem] bg-muted md:h-[60vh]" data-oid="4f2cfa7943">
            <img src={article.image} alt={article.imageAlt} onError={(event) => { event.currentTarget.hidden = true }} className="h-full w-full object-cover" data-oid="09b53c9869" />
          </div>
        </div>
      </section>

      <section className="relative z-10 pb-ds-3xl" data-oid="aecc9fd6f3">
        <div className="mx-auto grid max-w-[1100px] gap-ds-2xl px-ds-lg lg:grid-cols-[220px_1fr]" data-oid="7c6ca0f6a0">
          <aside className="hidden lg:block" data-oid="d61d2ebdfc">
            <div className="sticky top-[8rem]" data-oid="21b60bed96">
              <p className="text-muted-foreground t-article-toc-title" data-oid="1c3b3d65c4">In this article</p>
              <ol className="mt-ds-md flex flex-col gap-ds-sm border-l border-border" data-oid="7809afc89a">
                {article.sections.map((section, index) => (
                  <li key={section.heading} data-oid="63e92bf899" data-oid-shared="true" data-oid-instance-targetable="true">
                    <a href={`#section-${index}`} className="-ml-px block border-l-2 border-transparent py-ds-xs pl-ds-md text-muted-foreground transition-colors hover:border-primary hover:text-foreground t-article-toc" data-oid="0192508700" data-oid-shared="true" data-oid-instance-targetable="true">{section.heading}</a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          <article className="flex flex-col gap-ds-2xl" data-oid="4cedfdff7c" data-oid-text-editable="false">
            {article.sections.map((section, index) => (
              <Reveal key={section.heading}>
                <div id={`section-${index}`} className="scroll-mt-[7rem]" data-oid="87a6860a52" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:p|element:h2|expression:2e0fb41dfd83|expression:d42023809478">
                  <p className="text-primary t-label" data-oid="242a642d25" data-oid-shared="true" data-oid-instance-targetable="true">{String(index + 1).padStart(2, "0")}</p>
                  <h2 className="mt-ds-sm text-foreground t-article-h2" data-oid="ee603bdbf6" data-oid-shared="true" data-oid-instance-targetable="true">{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-ds-md text-muted-foreground t-article-p" data-oid="9bb547d66d" data-oid-shared="true" data-oid-instance-targetable="true">{paragraph}</p>
                  ))}
                  {section.points && (
                    <ul className="mt-ds-lg flex flex-col gap-ds-sm rounded-[1.5rem] border border-border bg-card p-ds-lg" data-oid="472e5eabd8" data-oid-shared="true">
                      {section.points.map((point) => (
                        <li key={point} className="flex items-start gap-ds-sm text-foreground t-article-li" data-oid="8a8561f3c7" data-oid-shared="true" data-oid-text-editable="false" data-oid-text-source="element:span|expression:71a7ca855f38">
                          <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-primary" data-oid="7539d54723" data-oid-shared="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}

            <Reveal>
              <div className="rounded-[2rem] bg-primary p-ds-xl md:p-ds-2xl" data-oid="842dbc8995">
                <p className="text-secondary t-eyebrow-sm" data-oid="1833f62003">Key takeaway</p>
                <h2 className="mt-ds-md text-primary-foreground t-article-h2">{article.takeaway.title}</h2>
                <ul className="mt-ds-lg flex flex-col gap-ds-sm">
                  {article.takeaway.points.map((point) => (
                    <li key={point} className="flex items-start gap-ds-sm text-primary-foreground t-article-li">
                      <span className="mt-[11px] h-2 w-2 shrink-0 rounded-full bg-secondary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </article>
        </div>
      </section>

      <section className="relative z-10 border-t border-border bg-card py-ds-3xl" data-oid="3981844d8b">
        <div className="mx-auto max-w-[1320px] px-ds-lg" data-oid="03b5246b27">
          <h2 className="text-foreground t-h2" data-oid="47ccdc5586">Keep reading.</h2>
          <ul className="mt-ds-xl grid gap-ds-lg md:grid-cols-3" data-oid="2a0aa5f085">
            {others.map((other, index) => (
              <li key={other.slug} data-index={index} data-oid="6f098a9371" data-oid-shared="true" data-oid-instance-targetable="true">
                <Link to={`/insights/${other.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border bg-background transition-colors hover:border-primary" data-oid="04f6d201b8" data-oid-shared="true" data-oid-instance-targetable="true">
                  <div className="h-48 overflow-hidden bg-muted" data-oid="270abf3578" data-oid-shared="true" data-oid-instance-targetable="true">
                    <img src={other.image} alt={other.imageAlt} onError={(event) => { event.currentTarget.hidden = true }} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" data-oid="ba7f3c34eb" data-oid-shared="true" data-oid-instance-targetable="true" />
                  </div>
                  <div className="flex flex-1 flex-col p-ds-lg" data-oid="8eb4ebe19d" data-oid-shared="true" data-oid-instance-targetable="true">
                    <span className="text-primary t-eyebrow-sm" data-oid="b44ecdcb76" data-oid-shared="true" data-oid-instance-targetable="true">{other.eyebrow}</span>
                    <span className="mt-ds-sm text-foreground t-title" data-oid="e158b9bac5" data-oid-shared="true" data-oid-instance-targetable="true">{other.title}</span>
                    <span className="mt-auto inline-flex items-center gap-ds-xs pt-ds-lg text-foreground t-button" data-oid="6899fda85e" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false">
                      Read the article · {other.readTime}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" data-oid="092c3fdd8f" data-oid-shared="true" data-oid-instance-targetable="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta variant="letter"
        title="Let’s talk about what you are building."
        text="If an article raises a question about your own project, we can discuss the requirements and help identify a sensible next step."
        cta="Contact Experibyte"
      />
    </main>
  )
}
