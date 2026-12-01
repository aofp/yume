# Model routing

The **yume** selection lets you choose a route for a tab. Yume estimates each request’s difficulty on a 1–100 scale, then uses the route’s model and thinking bands, provider availability, and account usage to pick a turn. Pin a specific model in **Model & tools** when the task calls for a fixed choice.

![Yume router builder with model ladders, thinking bands, and helper pools](../../assets/screenshots/router.webp)

## Choose a route

**lo**, **med**, and **high** are the initial route names. A mode can have its own model ladder, thinking range, and pool for helpers and lookups. Start with **med** for everyday work. Right-click the model selector to cycle the visible routes, or use `/effort med`. A tab remembers its route.

The router uses Claude and Codex when their CLIs and models are enabled. A new conversation can start with either provider. An existing chat keeps its provider in place. If its account reaches the router’s cap and the other account can take the turn, Yume can continue in a new tab and tells you where it went. You can select Gemini or Kiro directly in the model picker.

## Edit the ladder

1. Open **Model & tools → edit**, or search the command palette for **configure the yume router**.
2. Load a preset with **A**, **B**, or **C**. Choose **U** to start with your own ladder. A visible custom route needs at least one enabled model.
3. Drag a model tier into the ladder. A tier follows the newest enabled model of that tier. Open **versions** to pin a particular version.
4. Drag the model or thinking dividers to change their ranges. The arrow keys move a focused divider. Double-click it to even out that band.
5. Add models to the **helpers** row to control which models can scout, build, review, or handle small lookups. Save the preset to keep the edits in that slot.

You can rename a route and hide it from the selector. Router edits sync across Yume windows.

## Read the route row

Open the route row beneath your prompt to see its difficulty rating, model choice, thinking, and the usage or rule that influenced the decision. It also shows eligible helpers. The footer shows the models that worked on the turn and their reported or estimated costs. A listed helper is available to the turn and appears in its costs only when it does work.
