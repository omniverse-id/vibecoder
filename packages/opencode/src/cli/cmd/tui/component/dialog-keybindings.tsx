import { DialogSelect, type DialogSelectOption } from "@tui/ui/dialog-select"
import { useKeybind } from "@tui/context/keybind"
import type { KeybindsConfig } from "@opencode-ai/sdk"

// Map of keybinding keys to their descriptions
const KEYBIND_DESCRIPTIONS: Record<keyof KeybindsConfig, string> = {
  leader: "Leader key for keybind combinations",
  app_exit: "Exit the application",
  editor_open: "Open external editor",
  theme_list: "List available themes",
  sidebar_toggle: "Toggle sidebar",
  status_view: "View status",
  session_export: "Export session to editor",
  session_new: "Create a new session",
  session_list: "List all sessions",
  session_timeline: "Show session timeline",
  session_share: "Share current session",
  session_unshare: "Unshare current session",
  session_interrupt: "Interrupt current session",
  session_compact: "Compact the session",
  messages_page_up: "Scroll messages up by one page",
  messages_page_down: "Scroll messages down by one page",
  messages_half_page_up: "Scroll messages up by half page",
  messages_half_page_down: "Scroll messages down by half page",
  messages_first: "Navigate to first message",
  messages_last: "Navigate to last message",
  messages_copy: "Copy message",
  messages_undo: "Undo message",
  messages_redo: "Redo message",
  messages_toggle_conceal: "Toggle code block concealment in messages",
  model_list: "List available models",
  model_cycle_recent: "Next recently used model",
  model_cycle_recent_reverse: "Previous recently used model",
  command_list: "List available commands",
  keybindings_list: "Show all keybindings",
  agent_list: "List agents",
  agent_cycle: "Next agent",
  agent_cycle_reverse: "Previous agent",
  input_clear: "Clear input field",
  input_forward_delete: "Forward delete",
  input_paste: "Paste from clipboard",
  input_submit: "Submit input",
  input_newline: "Insert newline in input",
  history_previous: "Previous history item",
  history_next: "Next history item",
  session_child_cycle: "Next child session",
  session_child_cycle_reverse: "Previous child session",
}

export function DialogKeybindings() {
  const keybind = useKeybind()

  // Get all keybindings and map them to options
  const options: DialogSelectOption[] = Object.keys(keybind.all)
    .filter((key) => key !== "leader") // Exclude the leader key itself
    .map((key) => {
      const typedKey = key as keyof KeybindsConfig
      return {
        title: KEYBIND_DESCRIPTIONS[typedKey] || key,
        value: key,
        footer: keybind.print(typedKey),
      }
    })
    .sort((a, b) => a.title.localeCompare(b.title)) // Sort alphabetically by title

  return <DialogSelect title="Keybindings" options={options} />
}
