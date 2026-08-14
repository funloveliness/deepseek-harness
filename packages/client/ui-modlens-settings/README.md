# ui-modlens-settings

Visual configuration card for the local modlens vision bridge
(`modlens-funloveliness` settings namespace), registered into the plugin
configuration section (`settings.plugin.item` slot).

The card edits the flat section fields (`provider` / `baseUrl` / `model`) and
writes the engine key through the credentials domain under the reference the
section names (`apiKeyEnv`, defaulting to `DASHSCOPE_API_KEY`).

## Known Limitations and Deferred Work

- The card edits one engine (the default provider); additional engines can
  still be configured by hand in `~/.modlens/config.json`.
- Component and controller specs are not yet committed; behavior is covered
  by the same scope/credentials contracts the Host plugins own.
