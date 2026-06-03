
// ===============================
// Form handling
// ===============================

function $(id) {
  return document.getElementById(id);
}

function logSection(title, data) {
  console.group(title);
  console.log(data);
  console.groupEnd();
}

document.addEventListener(
  "DOMContentLoaded",
  () => {

    const form =
      $("resourceForm");

    if (!form) {
      console.warn(
        "resourceForm not found."
      );
      return;
    }

    form.addEventListener(
      "submit",
      onSubmit
    );
  }
);

async function onSubmit(event) {

  event.preventDefault();

  const submitter =
    event.submitter;

  const actionValue =
    submitter?.value ||
    "create";

  const resourceName =
    $("resourceName")
      ?.value.trim() ?? "";

  const resourceDescription =
    $("resourceDescription")
      ?.value.trim() ?? "";

  if (
    !isResourceNameValid(
      resourceName
    ) ||
    !isResourceDescriptionValid(
      resourceDescription
    )
  ) {
    alert(
      "Please correct the highlighted fields."
    );
    return;
  }

  const payload = {
    action: actionValue,

    resourceName,

    resourceDescription,

    resourceAvailable:
      $("resourceAvailable")
        ?.checked ?? false,

    resourcePrice:
      $("resourcePrice")
        ?.value ?? "",

    resourcePriceUnit:
      document.querySelector(
        'input[name="resourcePriceUnit"]:checked'
      )?.value ?? ""
  };

  logSection(
    "Sending payload",
    payload
  );

  try {

    const response =
      await fetch(
        "https://httpbin.org/post",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify(
            payload
          )
        }
      );

    if (!response.ok) {

      throw new Error(
        `HTTP ${response.status}`
      );
    }

    const data =
      await response.json();

    console.log(
      "Server response:",
      data
    );

    alert(
      "Resource created successfully."
    );

  } catch (err) {

    console.error(
      "POST error:",
      err
    );

    alert(
      "Failed to create resource."
    );
  }
}

