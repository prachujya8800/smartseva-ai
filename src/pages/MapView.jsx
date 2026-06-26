import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import L from "leaflet";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export default function MapView() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    async function loadIssues() {
      const snapshot = await getDocs(collection(db, "issues"));

      const data = snapshot.docs
        .map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        .filter(
          (issue) =>
            issue.latitude &&
            issue.longitude
        );

      setIssues(data);
    }

    loadIssues();
  }, []);

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <MapContainer
        center={[20.5937, 78.9629]} // India
        zoom={5}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {issues.map((issue) => (
          <Marker
            key={issue.id}
            position={[
              issue.latitude,
              issue.longitude,
            ]}
          >
            <Popup>
              <div style={{ width: "220px" }}>
                {issue.imageUrl && (
                  <img
                    src={issue.imageUrl}
                    alt="Issue"
                    style={{
                      width: "100%",
                      borderRadius: "8px",
                      marginBottom: "10px",
                    }}
                  />
                )}

                <h3>{issue.category}</h3>

                <p>
                  <b>Description:</b>
                  <br />
                  {issue.description}
                </p>

                <p>
                  <b>Priority:</b> {issue.priority}
                </p>

                <p>
                  <b>Status:</b> {issue.status}
                </p>

                <p>
                  <b>Department:</b> {issue.department}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}