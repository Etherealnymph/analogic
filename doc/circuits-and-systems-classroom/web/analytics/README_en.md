<a name="top"></a>

<p align="center">
  <a href="https://etherealnymph.github.io/analogic/doc/circuits-and-systems-classroom/index.html#docs"><img src="../../../../portal/analogic-49007af7-192.png" alt="Classroom analytics" width="100"></a>
</p>

<h1 align="center">Classroom analytics</h1>

<p align="center">
  <strong>For an existing deployment, keep these persistence identifiers unchanged:</strong>
</p>

<p align="center">
  <a href="README_cn.md"><img src="../../../../portal/readme/cn-off.svg" alt="简体中文"></a> &nbsp; <a href="README_en.md"><img src="../../../../portal/readme/en-on.svg" alt="English"></a>
</p>

<p align="center">
  <a href="https://etherealnymph.github.io/analogic/doc/circuits-and-systems-classroom/index.html#docs"><img src="../../../../portal/readme/open-en.svg" alt="Open website"></a>
</p>

<p align="center">
  <a href="https://github.com/Etherealnymph/analogic"><img src="https://img.shields.io/github/stars/Etherealnymph/analogic?style=flat" alt="GitHub Stars"></a> <a href="#license"><img src="https://img.shields.io/badge/License-MIT-785395" alt="License"></a>
</p>

<div align="center">

[Parent · Interactive classroom development](../README_en.md) &nbsp;·&nbsp; [All projects](../../../../README_en.md) &nbsp;·&nbsp; [Downloads](https://etherealnymph.github.io/analogic/downloads.html) &nbsp;·&nbsp; [⭐ Star](#stars)

</div>

<a name="reference"></a>

<details>
<summary>Original documentation and usage notes</summary>

<!-- classroom-source -->
# First-party analytics module

This directory is the complete, copyable analytics feature: browser tracking,
dashboard UI and styles, world-map data, HTTP routes, and the Cloudflare
Durable Object backend. The host app only mounts the dashboard component,
calls `useVisitStats`, calls `registerAnalyticsRoutes`, and re-exports the
Durable Object class.

For an existing deployment, keep these persistence identifiers unchanged:

- Durable Object binding: `VISIT_STATS`
- exported class: `VisitStatsDurableObject`
- object name: `global`
- schema version: `2`
- cookies: `adb_vid` and `adb_sid`
- routes: `/api/hit`, `/api/stats`, and `/api/analytics`

Changing the schema version intentionally starts a new analytics epoch and
clears the previous tables. Moving or importing these files does not affect
stored counts.
<!-- /classroom-source -->

</details>

<a name="stars"></a>

## ⭐ Star history and recognition

If a circuit or guide helped you test an idea, [star AnalogIC on GitHub](https://github.com/Etherealnymph/analogic). The chart and contributors cover the whole repository.

<p align="center">
  <a href="https://www.star-history.com/#Etherealnymph/analogic&amp;Date"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Etherealnymph/analogic&amp;type=Date&amp;theme=dark">
    <img width="760" src="https://api.star-history.com/svg?repos=Etherealnymph/analogic&amp;type=Date" alt="AnalogIC Star History">
  </picture></a>
</p>

### Contributors

<p align="center">
  <a href="https://github.com/Etherealnymph/analogic/graphs/contributors"><img src="https://contrib.rocks/image?repo=Etherealnymph/analogic" alt="AnalogIC contributors"></a>
</p>

[Issues and feedback](https://github.com/Etherealnymph/analogic/issues) · [Contributions](https://github.com/Etherealnymph/analogic/graphs/contributors)

<a name="license"></a>

## 📄 License

[MIT · Token Zhang](https://etherealnymph.github.io/analogic/doc/circuits-and-systems-classroom/LICENSE)

[↑ Back to top](#top)
