const issueButton = document.getElementById("issueButton");
const projectName = document.getElementById("projectName");
const status = document.getElementById("status");

function randomPart(length) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const values = new Uint32Array(length);

  crypto.getRandomValues(values);

  let result = "";

  for (let i = 0; i < length; i++) {
    result += chars[values[i] % chars.length];
  }

  return result;
}

function generateKey() {
  return `key-${randomPart(4)}-${randomPart(4)}-${randomPart(4)}`;
}

issueButton.addEventListener("click", async () => {
  const name = projectName.value.trim() || "key";

  status.textContent = "KeyProを発行中...";

  const key = generateKey();

  const zip = new JSZip();

  // README.md
  zip.file(
    "README.md",
`# KeyPro Project

This is a KeyPro project.

The project contains a public KeyPro Key.

The key is not confidential.
Use KeyPro Loader to load this project and obtain the key.
`
  );

  // is-a-key
  zip.file(
    "is-a-key",
    "KeyPro Key Project"
  );

  // package.json
  zip.file(
    "package.json",
    JSON.stringify({
      format: "keypro",
      version: "1.0",
      name: name,
      keyFile: "hereisthekey.txt",
      extension: "extensions.js"
    }, null, 2)
  );

  // extensions.js
  zip.file(
    "extensions.js",
`const KeyProExtensions = {
    keyEffects: {
        "${key}": {
            color: "purple",
            message: "Special color unlocked!"
        }
    }
};`
  );

  // hereisthekey.txt
  zip.file(
    "hereisthekey.txt",
`鍵は機密ではありません
鍵はこのtxtに含まれています

Key is ${key}

Example:
key-xxx-xxx
`
  );

  const blob = await zip.generateAsync({
    type: "blob"
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "key.keypro";
  a.click();

  URL.revokeObjectURL(url);

  status.textContent = `発行完了！ Key: ${key}`;
});
