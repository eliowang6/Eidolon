import React, {type ComponentProps, type ReactNode} from 'react';
import {TitleFormatterProvider} from '@docusaurus/theme-common/internal';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type {Props} from '@theme/ThemeProvider/TitleFormatter';
import {siteNameFor} from '../../../seo/site-meta';

type FormatterProp = ComponentProps<typeof TitleFormatterProvider>['formatter'];

export default function ThemeProviderTitleFormatter({
  children,
}: Props): ReactNode {
  const {i18n} = useDocusaurusContext();
  const locale = i18n.currentLocale;

  // Give every doc page a descriptive, search-friendly title length (30-65 chars)
  // without bloating the navbar siteName.
  const formatter: FormatterProp = (params) => {
    const rawTitle = (params.title ?? '').trim();
    const baseSite = siteNameFor(locale, params.siteTitle);
    if (!rawTitle || rawTitle === baseSite) {
      return locale === 'en'
        ? 'Sholarel Official Docs — Quick Start, Features Guide & FAQ'
        : 'Sholarel（原 Eidolon）官方使用文档 — 快速上手、功能手册与常见问题';
    }
    const suffix =
      locale === 'en'
        ? rawTitle.length < 24
          ? 'Sholarel AI Companion Official Docs'
          : 'Sholarel Official Docs'
        : rawTitle.length < 18
          ? 'Sholarel（原 Eidolon）AI 伴侣官方文档'
          : 'Sholarel 官方文档';
    return params.defaultFormatter({
      ...params,
      siteTitle: suffix,
    });
  };

  return (
    <TitleFormatterProvider formatter={formatter}>
      {children}
    </TitleFormatterProvider>
  );
}
