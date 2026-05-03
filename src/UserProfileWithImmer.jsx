import { useImmer } from "use-immer";
import "./UserProfileWithImmer.css";

function UserProfileWithImmer() {
  const [userProfile, updateUserProfile] = useImmer({
    name: "Kyle Kitching",
    email: "kyle@example.com",
    contactDetails: {
      phone: "202-555-1234",
      address: "Temple Hills, MD",
    },
    preferences: {
      newsletter: true,
      notifications: true,
    },
  });

  const updateName = (newName) => {
    updateUserProfile((draft) => {
      draft.name = newName;
    });
  };

  const updateContactDetails = (newPhone, newAddress) => {
    updateUserProfile((draft) => {
      draft.contactDetails.phone = newPhone;
      draft.contactDetails.address = newAddress;
    });
  };

  const toggleNewsletterSubscription = () => {
    updateUserProfile((draft) => {
      draft.preferences.newsletter = !draft.preferences.newsletter;
    });
  };

  const toggleNotifications = () => {
    updateUserProfile((draft) => {
      draft.preferences.notifications = !draft.preferences.notifications;
    });
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1>User Profile With Immer</h1>
        <p>Update nested profile state using the useImmer hook.</p>

        <div className="form-section">
          <label>Name</label>
          <input
            type="text"
            value={userProfile.name}
            onChange={(event) => updateName(event.target.value)}
          />

          <label>Phone</label>
          <input
            type="text"
            value={userProfile.contactDetails.phone}
            onChange={(event) =>
              updateContactDetails(
                event.target.value,
                userProfile.contactDetails.address
              )
            }
          />

          <label>Address</label>
          <input
            type="text"
            value={userProfile.contactDetails.address}
            onChange={(event) =>
              updateContactDetails(
                userProfile.contactDetails.phone,
                event.target.value
              )
            }
          />

          <div className="toggle-row">
            <span>Newsletter Subscription</span>
            <button onClick={toggleNewsletterSubscription}>
              {userProfile.preferences.newsletter ? "Subscribed" : "Not Subscribed"}
            </button>
          </div>

          <div className="toggle-row">
            <span>Notifications</span>
            <button onClick={toggleNotifications}>
              {userProfile.preferences.notifications ? "On" : "Off"}
            </button>
          </div>
        </div>

        <div className="state-display">
          <h2>Current Profile State</h2>
          <pre>{JSON.stringify(userProfile, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}

export default UserProfileWithImmer;