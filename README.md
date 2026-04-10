# Soaring Weather Planner: Kinetic Horizon

Modern web application based on the Stitch "Kinetic Horizon" design system.

## Project Specification: ThermaGlide
**Weather Application**
*(Note: "ThermaGlide" is used as a placeholder name)*

### 1. Executive Summary
ThermaGlide is a specialized meteorological platform designed strictly for the needs of sailplane and glider pilots. Unlike general aviation weather apps that focus on avoiding weather, ThermaGlide helps pilots find specific weather phenomena—namely, atmospheric instability, thermal updrafts, and ridge/wave lift. The platform will ingest raw meteorological data (GRIB2), calculate soaring-specific parameters, and visualize them through an interactive map interface and cross-sectional route planning tools.

### 2. Target Audience
*   **Primary:** Cross-country glider pilots and competition pilots who require high-fidelity predictive models for route optimization.
*   **Secondary:** Student pilots and local club pilots looking for clear visual indicators of local soaring conditions for safe, localized flights.

### 3. Core Features & Functional Requirements

#### 3.1. High-Resolution Interactive Map Overlay
*   **Requirement:** A dynamic map capable of layering highly specific meteorological data.
*   **Key Layers:**
    *   **Thermal Updraft Velocity:** Heatmap showing expected thermal strength (feet per minute / knots).
    *   **Top of Lift / Boundary Layer Depth:** Maximum usable altitude for thermals.
    *   **Cloud Base (LCL):** Altitude of cumulus cloud formation.
    *   **Cloud Cover:** Percentage of sky covered by high/mid/low clouds (to predict solar heating).
    *   **Wind Particles:** Animated wind vectors at various altitudes (surface, 3,000ft, 5,000ft, 10,000ft).
*   **Time Slider:** Users must be able to scrub forward and backward in time (e.g., in 1-hour increments) to see how conditions evolve throughout the day.

#### 3.2. Route Weather Cross-Section (The "Killer Feature")
*   **Requirement:** A 2D graph generated dynamically based on a user-drawn flight path.
*   **Functionality:** The user plots waypoints on the map. The app calculates the user's estimated time of arrival at each point (based on a user-inputted average speed). It then generates a cross-section showing terrain elevation, cloud base, and thermal top heights at the exact time the pilot expects to be at that location.

#### 3.3. Interactive Point Soundings (Skew-T Log-P)
*   **Requirement:** Visual representation of atmospheric stability at any given coordinate.
*   **Functionality:** Clicking anywhere on the map generates a localized Skew-T diagram, allowing advanced pilots to read the temperature and dewpoint profiles, identify inversion layers, and assess thunderstorm risk (CAPE/CIN).

#### 3.4. Offline Mobile Mode (In-Flight UX)
*   **Requirement:** The mobile application must function without an internet connection.
*   **Functionality:** Pilots can download their planned route's weather data (a "corridor" of data) and local airspace files to their device before takeoff. The UI must feature high-contrast modes for direct sunlight readability.

#### 3.5. Airspace and Waypoint Integration
*   **Requirement:** Seamless overlay of aviation regulatory data.
*   **Functionality:** Integration of global airspace boundaries, glider airfields, and standard turn-points so pilots can ensure their optimal weather route does not violate restricted airspace.

### 4. Technical Architecture

#### 4.1. Data Ingestion & Backend
*   **Data Sources:**
    *   Global: NOAA GFS, ECMWF open data.
    *   High-Resolution Regional: HRRR (US), ICON-D2 (Europe).
    *   Airspace: OpenAIP API.
*   **Data Processing Pipeline:**
    *   A backend service (likely built in Python) operating on a cron schedule to download massive GRIB2 files as soon as agencies publish them.
    *   Use libraries like `xarray` and `eccodes` to extract temperature, humidity, wind, and pressure data.
    *   Calculate proprietary soaring parameters (Thermal Index, buoyancy) using atmospheric physics algorithms.
*   **Database/Storage:**
    *   AWS S3 (or similar blob storage) for storing processed map tiles and JSON data payloads for fast retrieval.

#### 4.2. Frontend (Web & Pre-Flight Planning)
*   **Framework:** React.js (Current implementation using Vite).
*   **Map Rendering Engine:** Mapbox GL JS or MapLibre (crucial for rendering complex vector tiles and WebGL wind particle animations smoothly).

#### 4.3. Frontend (Mobile & In-Flight)
*   **Framework:** React Native or Flutter.
*   **Local Storage:** SQLite or Realm to handle the caching of offline map tiles and weather data corridors.

### 5. Phased Development Roadmap
*   **Phase 1: The Data Pipeline (Backend MVP)**
    *   Establish ingestion of a single, reliable model (e.g., GFS).
    *   Build the Python algorithms to calculate Cloud Base and Top of Lift from raw temperature/dewpoint data.
    *   Format output into usable APIs/JSON.
*   **Phase 2: Web Map MVP (Visuals)**
    *   Implement MapLibre/Mapbox.
    *   Overlay the calculated data as color-coded heatmaps.
    *   Build the time-slider functionality.
*   **Phase 3: Advanced Features**
    *   Implement the Route Weather Cross-Section tool.
    *   Integrate Airspace data (OpenAIP).
    *   Add point-and-click Skew-T generation.
*   **Phase 4: Mobile & Offline**
    *   Port the map interface to iOS/Android.
    *   Build the offline caching system for route data.
    *   Design the high-contrast, large-touch-target UI for in-cockpit use.

### 6. Risks and Constraints
*   **Data Costs:** Bandwidth costs for handling terabytes of GRIB files can scale quickly.
*   **Liability:** The application is a supplementary planning tool and does not replace official meteorological briefings.
*   **Performance:** Rendering heavy weather overlays on mobile devices in a hot cockpit can cause thermal throttling. Optimization is critical.
