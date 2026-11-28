---
title: Warehouse Inspection Robot
blurb: A mobile robot that checks warehouse shelf inventory by raising a camera to each bin, reading shelf labels, counting items, and comparing them with expected stock.
contribution: I built the Raspberry Pi drivers and sensor interfaces, integrated live sensor data, and developed navigation and obstacle rerouting in Webots.
category: Robotics & embedded systems
status: Capstone project
preview: forklift
tech:
  - C / C++
  - Python
  - Webots
  - Raspberry Pi
  - ESP32
  - LiDAR / AprilTags
---

## What the robot does

Warehouse inventory checks mean visiting shelf after shelf and comparing what is physically in each bin with what the inventory system expects. This robot is designed to perform that inspection along a known aisle, including bins at different heights.

A telescoping camera mast brings the camera to the shelf being inspected. AprilTags provide shelf identification and alignment references; the inspection software is designed to read labels and count items. The resulting observations are compared with inventory records so discrepancies can be reported in an operator dashboard.

The core task is shelf inspection. Pallet retrieval is an optional extension of the same platform.

## My work

I worked on the software connecting the Raspberry Pi to the robot's devices, and on the navigation needed to move through the shelf environment.

- **Raspberry Pi drivers:** wrote the device drivers and interfaces used to communicate with the robot's sensors and control hardware.
- **Sensor integration:** connected LiDAR, IMU, and camera inputs to the onboard software, including live LiDAR scans from the physical robot.
- **Navigation:** developed the Webots navigation prototype and obstacle-rerouting behavior in a warehouse-style shelf environment.

These components connect the robot's sensing and actuation to the software that coordinates its movement and inspection tasks.

## Raspberry Pi and sensor interfaces

The Raspberry Pi sits between the sensors, embedded controllers, and higher-level robot software. I wrote the drivers and interfaces that make those devices accessible from the Pi, so the rest of the software can consume sensor readings and communicate with the hardware.

The sensor inputs serve different purposes: LiDAR observes surrounding geometry, the IMU provides motion and orientation measurements, and the cameras support shelf identification and inspection. Live LiDAR scans have been brought up on the physical robot, alongside camera feeds and AprilTag detection in the dashboard.

Mast commands pass from the Pi to an ESP32 over USB serial. The ESP32 drives the lead-screw motor and reads the bottom limit switch used for homing. Chassis commands use a separate interface to the drive motor controller.

## Navigation around shelves

I developed navigation and obstacle rerouting in Webots, using a structured aisle with shelves and obstacles. This lets me test how the robot moves through the environment and changes its route when its path is obstructed.

<figure class="robot-demo">
<video controls playsinline preload="metadata" poster="../../asset/forklift/navigation-poster.jpg" aria-label="Webots simulation of obstacle avoidance and rerouting at eight times speed">
<source src="../../asset/forklift/obstacle_avoidance_rerouting_8x.mp4" type="video/mp4">
<a href="../../asset/forklift/obstacle_avoidance_rerouting_8x.mp4">Watch the obstacle rerouting demonstration</a>
</video>
<figcaption>My navigation prototype in Webots · Obstacle avoidance and rerouting, shown at 8× speed.</figcaption>
</figure>

The shelf layout is predefined, and AprilTags provide location and alignment references. The robot can therefore focus on reaching and inspecting known shelves without first mapping an unknown warehouse.

The navigation video shows simulation behavior. Physical sensor bring-up and mast operation are demonstrated on the assembled robot; chassis navigation and the complete inspection cycle are still being integrated.

## Reaching different shelf heights

The camera mast gives one mobile base access to multiple shelf levels. A motor-driven lead screw raises and lowers the camera, and the bottom limit switch establishes a repeatable home position.

The video at the top shows the physical prototype's mast moving. The assembled robot combines the mobile base, onboard electronics, sensors, and telescoping mechanism; the Pi software provides the connection between these devices and the inspection workflow.

## System architecture

The hardware separates onboard computing, sensing, mast control, and chassis control. This keeps the device interfaces distinct while allowing higher-level software to coordinate them.

<figure>
<img src="../../asset/forklift/hardware%20diagram.png" alt="Hardware architecture showing the power system, Raspberry Pi, sensors, chassis controller, and ESP32 camera mast" loading="lazy">
<figcaption>Hardware architecture · Raspberry Pi, sensor connections, embedded controllers, and power distribution.</figcaption>
</figure>

The software follows the same separation. Device interfaces feed navigation and inspection; mission control coordinates the task and connects inspection results with the inventory database and operator interface.

<figure>
<img src="../../asset/forklift/software%20diagram.png" alt="Software architecture separating mission control, navigation and safety, inspection, sensor interfaces, mast control, and chassis control" loading="lazy">
<figcaption>Software architecture · From device drivers to navigation, shelf inspection, and inventory comparison. Diagram colors reflect the prototype's integration snapshot.</figcaption>
</figure>
