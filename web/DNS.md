# sloptropica.org DNS

GitHub Pages is attached to `sloptropica.org` and the deploy artifact includes the CNAME file. At the registrar, set the apex records to the GitHub Pages addresses below.

```text
@     A      185.199.108.153
@     A      185.199.109.153
@     A      185.199.110.153
@     A      185.199.111.153
www   CNAME  tstout729.github.io
```

Remove conflicting parking or forwarding records. After DNS propagates, enable HTTPS in the repository Pages settings and verify both `https://sloptropica.org` and `https://www.sloptropica.org`.
