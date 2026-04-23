// @ts-nocheck
import { SlashCommand } from "../../../slash-commands/SlashCommand.js";
import { SlashCommandParser } from "../../../slash-commands/SlashCommandParser.js";
import {
  openWorldEngineDatasourceSelector,
  openWorldEngineEditor,
  reloadWorldEngineData,
  setupWorldEnginePanel,
  setupWorldEngineSettings,
} from "./dist/extension.js";

function registerSlashCommands() {
  function WorldEngineDatasourceSelector() {
    void openWorldEngineDatasourceSelector();
    return "";
  }

  function WorldEngineEditor() {
    void openWorldEngineEditor();
    return "";
  }

  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "we-book",
    callback: WorldEngineDatasourceSelector,
    helpString: `
      <h4>Select WorldEngine datasource</h4>
      <br>Opens a popup that lets you choose the exact World Info book name for the current chat.
      <br>The selected datasource must end with <code>-WorldEngine</code>.
      <br>The chosen book name is stored in chat metadata for the active chat.
      <br>Example:
      <ul>
        <li><code>/we-book</code></li>
      </ul>
    `,
    aliases: ["worldengine-book"],
    returns: "Empty string after opening the datasource selector popup.",
  }));

  SlashCommandParser.addCommandObject(SlashCommand.fromProps({
    name: "we-edit",
    callback: WorldEngineEditor,
    helpString: `
      <h4>Open WorldEngine Editor</h4>
      <br>Opens a popup to edit locations and graph connections for the current WorldEngine datasource.
      <br>Requires a datasource to be selected first with <code>/we-book</code>.
      <br>Example:
      <ul>
        <li><code>/we-edit</code></li>
      </ul>
    `,
    aliases: ["worldengine-edit"],
    returns: "Empty string after opening the editor popup.",
  }));
}

jQuery(() => {
  try {
    setupWorldEngineSettings();
    setupWorldEnginePanel();
    registerSlashCommands();
    console.log("WorldEngine: shell loaded");
  } catch (error) {
    console.error("WorldEngine: failed to initialize shell", error);
  }
});
