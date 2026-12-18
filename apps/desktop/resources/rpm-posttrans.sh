#!/bin/sh
# Releases with electron-builder's default postun remove the new launcher on
# upgrade. Repair it after all old-package scriptlets have finished as well.
if [ -x '/opt/MeAgent/meagent-desktop' ]; then
  if type update-alternatives >/dev/null 2>&1; then
    update-alternatives --install '/usr/bin/meagent-desktop' 'meagent-desktop' '/opt/MeAgent/meagent-desktop' 100
  else
    ln -sf '/opt/MeAgent/meagent-desktop' '/usr/bin/meagent-desktop'
  fi
  # Replacing a PNG in place may leave the theme directory timestamp unchanged.
  # Let desktop icon loaders recheck it even on systems without a file trigger.
  touch -c /usr/share/icons/hicolor || :
fi
