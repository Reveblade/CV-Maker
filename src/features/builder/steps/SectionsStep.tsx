import { CaretLeft, CaretRight, Plus, Trash } from '@phosphor-icons/react'
import { useState, type ReactNode } from 'react'
import { MonthPicker, SegmentedControl } from '@/features/builder/controls'
import { Button, Field, Input, StepIntro, Toggle } from '@/features/builder/ui'
import { messages } from '@/i18n'
import { LIMITS, clip } from '@/lib/limits'
import { fieldSeeds } from '@/lib/placeholder'
import {
  emptyCertification,
  emptyEducation,
  emptyExperience,
  emptyLanguage,
  emptyProject,
  emptyPublication,
} from '@/lib/seed'
import { useCvStore } from '@/state/cv-store'
import type { SectionKey } from '@/types/cv'

const KEYS: SectionKey[] = [
  'experience',
  'education',
  'skills',
  'certifications',
  'projects',
  'languages',
  'publications',
  'localDetails',
]

export function SectionsStep() {
  const locale = useCvStore((s) => s.locale)
  const doc = useCvStore((s) => s.doc)
  const patchDoc = useCvStore((s) => s.patchDoc)
  const patchLocal = useCvStore((s) => s.patchLocal)
  const setSection = useCvStore((s) => s.setSection)
  const t = messages(locale)
  const seed = fieldSeeds(locale)
  const [focus, setFocus] = useState<SectionKey>('experience')
  const [item, setItem] = useState(0)

  const toggle = (key: SectionKey, on: boolean) => {
    setSection(key, on)
    if (key === 'experience' && on && doc.experience.length === 0) patchDoc({ experience: [emptyExperience()] })
    if (key === 'education' && on && doc.education.length === 0) patchDoc({ education: [emptyEducation()] })
    if (key === 'certifications' && on && doc.certifications.length === 0) {
      patchDoc({ certifications: [emptyCertification()] })
    }
    if (key === 'projects' && on && doc.projects.length === 0) patchDoc({ projects: [emptyProject()] })
    if (key === 'languages' && on && doc.languages.length === 0) patchDoc({ languages: [emptyLanguage()] })
    if (key === 'publications' && on && doc.publications.length === 0) {
      patchDoc({ publications: [emptyPublication()] })
    }
    setFocus(key)
    setItem(0)
  }

  const labels: Record<SectionKey, string> = {
    summary: t.nav.summary,
    experience: t.sections.experience,
    education: t.sections.education,
    skills: t.sections.skills,
    certifications: t.sections.certifications,
    projects: t.sections.projects,
    languages: t.sections.languages,
    publications: t.sections.publications,
    localDetails: t.sections.localDetails,
  }

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col">
      <StepIntro title={t.sections.title} lead={t.sections.lead} />
      <div className="mb-3 shrink-0">
        <SegmentedControl
          value={focus}
          columns={4}
          onChange={(key) => {
            setFocus(key)
            setItem(0)
          }}
          options={KEYS.map((key) => ({
            value: key,
            label: labels[key],
            muted: !doc.sections[key],
          }))}
        />
      </div>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3 overflow-hidden">
        <Toggle checked={doc.sections[focus]} onChange={(v) => toggle(focus, v)} label={t.sections.include} />

        {focus === 'experience' && doc.sections.experience ? (
          <ListPager
            index={item}
            total={doc.experience.length}
            onIndex={setItem}
            onAdd={() => {
              if (doc.experience.length >= LIMITS.experience) return
              patchDoc({ experience: [...doc.experience, emptyExperience()] })
              setItem(doc.experience.length)
            }}
            canAdd={doc.experience.length < LIMITS.experience}
            onRemove={() => {
              patchDoc({ experience: doc.experience.filter((_, i) => i !== item) })
              setItem(Math.max(0, item - 1))
            }}
            add={t.sections.add}
            remove={t.sections.remove}
            label={t.sections.item}
          >
            {doc.experience[item] ? (
              <div className="grid min-w-0 grid-cols-2 gap-2">
                <Field label={t.sections.titleField}>
                  <Input
                    maxLength={LIMITS.headline}
                    placeholder={seed.experience.title}
                    value={doc.experience[item].title}
                    onChange={(e) =>
                      patchDoc({
                        experience: doc.experience.map((row, i) =>
                          i === item ? { ...row, title: clip(e.target.value, LIMITS.headline) } : row,
                        ),
                      })
                    }
                  />
                </Field>
                <Field label={t.sections.employer}>
                  <Input
                    maxLength={LIMITS.headline}
                    placeholder={seed.experience.employer}
                    value={doc.experience[item].employer}
                    onChange={(e) =>
                      patchDoc({
                        experience: doc.experience.map((row, i) =>
                          i === item ? { ...row, employer: clip(e.target.value, LIMITS.headline) } : row,
                        ),
                      })
                    }
                  />
                </Field>
                <Field label={t.sections.start}>
                  <MonthPicker
                    locale={locale}
                    placeholder={t.sections.month}
                    value={doc.experience[item].start}
                    onChange={(start) =>
                      patchDoc({
                        experience: doc.experience.map((row, i) => (i === item ? { ...row, start } : row)),
                      })
                    }
                  />
                </Field>
                <Field label={t.sections.end}>
                  <MonthPicker
                    locale={locale}
                    placeholder={t.sections.month}
                    disabled={doc.experience[item].current}
                    value={doc.experience[item].end}
                    onChange={(end) =>
                      patchDoc({
                        experience: doc.experience.map((row, i) => (i === item ? { ...row, end } : row)),
                      })
                    }
                  />
                </Field>
                <div className="col-span-2">
                  <Toggle
                    checked={doc.experience[item].current}
                    onChange={(current) =>
                      patchDoc({
                        experience: doc.experience.map((row, i) =>
                          i === item ? { ...row, current, end: current ? '' : row.end } : row,
                        ),
                      })
                    }
                    label={t.sections.current}
                  />
                </div>
                <Field label={t.sections.bullets}>
                  <Input
                    maxLength={LIMITS.bullet}
                    placeholder={seed.experience.bullet}
                    value={doc.experience[item].bullets[0] ?? ''}
                    onChange={(e) =>
                      patchDoc({
                        experience: doc.experience.map((row, i) =>
                          i === item
                            ? { ...row, bullets: [clip(e.target.value, LIMITS.bullet), ...row.bullets.slice(1)] }
                            : row,
                        ),
                      })
                    }
                  />
                </Field>
                <Field label="2">
                  <Input
                    maxLength={LIMITS.bullet}
                    placeholder={seed.experience.bullet2}
                    value={doc.experience[item].bullets[1] ?? ''}
                    onChange={(e) => {
                      const bullets = [...doc.experience[item]!.bullets]
                      bullets[1] = clip(e.target.value, LIMITS.bullet)
                      patchDoc({
                        experience: doc.experience.map((row, i) => (i === item ? { ...row, bullets } : row)),
                      })
                    }}
                  />
                </Field>
              </div>
            ) : null}
          </ListPager>
        ) : null}

        {focus === 'education' && doc.sections.education ? (
          <ListPager
            index={item}
            total={doc.education.length}
            onIndex={setItem}
            onAdd={() => {
              if (doc.education.length >= LIMITS.education) return
              patchDoc({ education: [...doc.education, emptyEducation()] })
              setItem(doc.education.length)
            }}
            canAdd={doc.education.length < LIMITS.education}
            onRemove={() => {
              patchDoc({ education: doc.education.filter((_, i) => i !== item) })
              setItem(Math.max(0, item - 1))
            }}
            add={t.sections.add}
            remove={t.sections.remove}
            label={t.sections.item}
          >
            {doc.education[item] ? (
              <div className="grid min-w-0 grid-cols-2 gap-2">
                <Field label={t.sections.school}>
                  <Input
                    placeholder={seed.education.school}
                    value={doc.education[item].school}
                    onChange={(e) =>
                      patchDoc({
                        education: doc.education.map((row, i) =>
                          i === item ? { ...row, school: e.target.value } : row,
                        ),
                      })
                    }
                  />
                </Field>
                <Field label={t.sections.degree}>
                  <Input
                    placeholder={seed.education.degree}
                    value={doc.education[item].degree}
                    onChange={(e) =>
                      patchDoc({
                        education: doc.education.map((row, i) =>
                          i === item ? { ...row, degree: e.target.value } : row,
                        ),
                      })
                    }
                  />
                </Field>
                <Field label={t.sections.field}>
                  <Input
                    placeholder={seed.education.field}
                    value={doc.education[item].field}
                    onChange={(e) =>
                      patchDoc({
                        education: doc.education.map((row, i) =>
                          i === item ? { ...row, field: e.target.value } : row,
                        ),
                      })
                    }
                  />
                </Field>
                <Field label={t.sections.year}>
                  <MonthPicker
                    locale={locale}
                    placeholder={t.sections.month}
                    value={doc.education[item].end}
                    onChange={(end) =>
                      patchDoc({
                        education: doc.education.map((row, i) => (i === item ? { ...row, end } : row)),
                      })
                    }
                  />
                </Field>
              </div>
            ) : null}
          </ListPager>
        ) : null}

        {focus === 'skills' && doc.sections.skills ? (
          <div className="grid gap-2">
            <Input
              placeholder={seed.skill}
              onKeyDown={(e) => {
                if (e.key !== 'Enter') return
                e.preventDefault()
                const value = clip(e.currentTarget.value.trim(), LIMITS.skill)
                if (!value || doc.skills.length >= LIMITS.skills) return
                patchDoc({ skills: [...doc.skills, value] })
                e.currentTarget.value = ''
              }}
            />
            <p className="text-[11px] text-muted">{t.sections.skillPlaceholder}</p>
            <div className="flex flex-wrap gap-1.5">
              {doc.skills.map((skill, index) => (
                <button
                  key={`${skill}-${index}`}
                  type="button"
                  className="rounded bg-white px-2 py-1 text-[12px] ring-1 ring-line"
                  onClick={() => patchDoc({ skills: doc.skills.filter((_, i) => i !== index) })}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {focus === 'certifications' && doc.sections.certifications && doc.certifications[item] ? (
          <ListPager
            index={item}
            total={doc.certifications.length}
            onIndex={setItem}
            onAdd={() => {
              if (doc.certifications.length >= LIMITS.certifications) return
              patchDoc({ certifications: [...doc.certifications, emptyCertification()] })
              setItem(doc.certifications.length)
            }}
            canAdd={doc.certifications.length < LIMITS.certifications}
            onRemove={() => {
              patchDoc({ certifications: doc.certifications.filter((_, i) => i !== item) })
              setItem(Math.max(0, item - 1))
            }}
            add={t.sections.add}
            remove={t.sections.remove}
            label={t.sections.item}
          >
            <div className="grid min-w-0 grid-cols-2 gap-2">
              <Field label={t.sections.name}>
                <Input
                  placeholder={seed.cert.name}
                  value={doc.certifications[item].name}
                  onChange={(e) =>
                    patchDoc({
                      certifications: doc.certifications.map((row, i) =>
                        i === item ? { ...row, name: e.target.value } : row,
                      ),
                    })
                  }
                />
              </Field>
              <Field label={t.sections.year}>
                <Input
                  placeholder={seed.cert.year}
                  value={doc.certifications[item].year}
                  onChange={(e) =>
                    patchDoc({
                      certifications: doc.certifications.map((row, i) =>
                        i === item ? { ...row, year: e.target.value } : row,
                      ),
                    })
                  }
                />
              </Field>
            </div>
          </ListPager>
        ) : null}

        {focus === 'projects' && doc.sections.projects && doc.projects[item] ? (
          <ListPager
            index={item}
            total={doc.projects.length}
            onIndex={setItem}
            onAdd={() => {
              if (doc.projects.length >= LIMITS.projects) return
              patchDoc({ projects: [...doc.projects, emptyProject()] })
              setItem(doc.projects.length)
            }}
            canAdd={doc.projects.length < LIMITS.projects}
            onRemove={() => {
              patchDoc({ projects: doc.projects.filter((_, i) => i !== item) })
              setItem(Math.max(0, item - 1))
            }}
            add={t.sections.add}
            remove={t.sections.remove}
            label={t.sections.item}
          >
            <div className="grid gap-2">
              <Field label={t.sections.name}>
                <Input
                  placeholder={seed.project.name}
                  value={doc.projects[item].name}
                  onChange={(e) =>
                    patchDoc({
                      projects: doc.projects.map((row, i) => (i === item ? { ...row, name: e.target.value } : row)),
                    })
                  }
                />
              </Field>
              <Field label={t.sections.description}>
                  <Input
                    maxLength={LIMITS.projectDescription}
                    placeholder={seed.project.description}
                    value={doc.projects[item].description}
                  onChange={(e) =>
                    patchDoc({
                      projects: doc.projects.map((row, i) =>
                        i === item ? { ...row, description: clip(e.target.value, LIMITS.projectDescription) } : row,
                      ),
                    })
                  }
                />
              </Field>
            </div>
          </ListPager>
        ) : null}

        {focus === 'languages' && doc.sections.languages && doc.languages[item] ? (
          <ListPager
            index={item}
            total={doc.languages.length}
            onIndex={setItem}
            onAdd={() => {
              if (doc.languages.length >= LIMITS.languages) return
              patchDoc({ languages: [...doc.languages, emptyLanguage()] })
              setItem(doc.languages.length)
            }}
            canAdd={doc.languages.length < LIMITS.languages}
            onRemove={() => {
              patchDoc({ languages: doc.languages.filter((_, i) => i !== item) })
              setItem(Math.max(0, item - 1))
            }}
            add={t.sections.add}
            remove={t.sections.remove}
            label={t.sections.item}
          >
            <div className="grid min-w-0 grid-cols-2 gap-2">
              <Field label={t.sections.name}>
                <Input
                  placeholder={seed.language.name}
                  value={doc.languages[item].name}
                  onChange={(e) =>
                    patchDoc({
                      languages: doc.languages.map((row, i) => (i === item ? { ...row, name: e.target.value } : row)),
                    })
                  }
                />
              </Field>
              <Field label={t.sections.level}>
                <Input
                  placeholder={seed.language.level}
                  value={doc.languages[item].level}
                  onChange={(e) =>
                    patchDoc({
                      languages: doc.languages.map((row, i) => (i === item ? { ...row, level: e.target.value } : row)),
                    })
                  }
                />
              </Field>
            </div>
          </ListPager>
        ) : null}

        {focus === 'publications' && doc.sections.publications && doc.publications[item] ? (
          <ListPager
            index={item}
            total={doc.publications.length}
            onIndex={setItem}
            onAdd={() => {
              if (doc.publications.length >= LIMITS.publications) return
              patchDoc({ publications: [...doc.publications, emptyPublication()] })
              setItem(doc.publications.length)
            }}
            canAdd={doc.publications.length < LIMITS.publications}
            onRemove={() => {
              patchDoc({ publications: doc.publications.filter((_, i) => i !== item) })
              setItem(Math.max(0, item - 1))
            }}
            add={t.sections.add}
            remove={t.sections.remove}
            label={t.sections.item}
          >
            <div className="grid gap-2">
              <Field label={t.sections.name}>
                <Input
                  placeholder={seed.publication.title}
                  value={doc.publications[item].title}
                  onChange={(e) =>
                    patchDoc({
                      publications: doc.publications.map((row, i) =>
                        i === item ? { ...row, title: e.target.value } : row,
                      ),
                    })
                  }
                />
              </Field>
              <Field label={t.sections.venue}>
                <Input
                  placeholder={seed.publication.venue}
                  value={doc.publications[item].venue}
                  onChange={(e) =>
                    patchDoc({
                      publications: doc.publications.map((row, i) =>
                        i === item ? { ...row, venue: e.target.value } : row,
                      ),
                    })
                  }
                />
              </Field>
            </div>
          </ListPager>
        ) : null}

        {focus === 'localDetails' && doc.sections.localDetails ? (
          <div className="grid min-w-0 grid-cols-2 gap-2">
            <p className="col-span-2 text-[12px] text-muted">{t.sections.localHint}</p>
            <Field label={t.sections.dateOfBirth}>
              <Input
                maxLength={LIMITS.localField}
                placeholder={seed.local.dateOfBirth}
                value={doc.localDetails.dateOfBirth}
                onChange={(e) => patchLocal({ dateOfBirth: clip(e.target.value, LIMITS.localField) })}
              />
            </Field>
            <Field label={t.sections.military}>
              <Input
                maxLength={LIMITS.localField}
                placeholder={seed.local.military}
                value={doc.localDetails.military}
                onChange={(e) => patchLocal({ military: clip(e.target.value, LIMITS.localField) })}
              />
            </Field>
          </div>
        ) : null}
      </div>
    </div>
  )
}

function ListPager({
  index,
  total,
  onIndex,
  onAdd,
  onRemove,
  add,
  remove,
  label,
  canAdd = true,
  children,
}: {
  index: number
  total: number
  onIndex: (n: number) => void
  onAdd: () => void
  onRemove: () => void
  add: string
  remove: string
  label: string
  canAdd?: boolean
  children: ReactNode
}) {
  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 overflow-hidden">
      <div className="flex min-w-0 items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1">
          <Button variant="ghost" className="h-8 w-8 px-0" disabled={index <= 0} onClick={() => onIndex(index - 1)}>
            <CaretLeft size={14} />
          </Button>
          <span className="font-mono text-[11px] whitespace-nowrap text-muted">
            {label.replace('{n}', String(index + 1)).replace('{total}', String(Math.max(total, 1)))}
          </span>
          <Button
            variant="ghost"
            className="h-8 w-8 px-0"
            disabled={index >= total - 1}
            onClick={() => onIndex(index + 1)}
          >
            <CaretRight size={14} />
          </Button>
        </div>
        <div className="flex shrink-0 gap-1">
          <Button variant="line" className="h-8 px-2" disabled={!canAdd} onClick={onAdd}>
            <Plus size={12} /> {add}
          </Button>
          <Button variant="ghost" className="h-8 px-2" onClick={onRemove}>
            <Trash size={12} /> {remove}
          </Button>
        </div>
      </div>
      <div className="min-h-0 min-w-0 flex-1 overflow-hidden">{children}</div>
    </div>
  )
}
