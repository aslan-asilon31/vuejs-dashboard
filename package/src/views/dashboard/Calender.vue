<template>
  <!-- <div class="container-fluid">
    <div class="row">
      <div class="col-xl-12">
        <div class="card">
          <div class="card-body">
            <div class="row">
              <div class="col-xl-9 col-xxl-8">
                <div id="calendar" class="fullcalendar">
                  <FullCalendar :options="calendarOptions" />
                </div>
              </div>
              <div class="col-xl-3 col-xxl-4">
                <div>
                  <div class="mb-3">
                    <h4 class="card-title">Schedules</h4>
                    <span>December 24, Thursday</span>
                  </div>
                  <div class="calender-time">
                    <span class="fs-18 font-w500">7 AM</span>
                  </div>
                  <div class="badge-btn mb-4">
                    <span class="badge badge-xxl badge-success light text-start">Morning Coffee</span>
                  </div>
                  <div class="calender-time">
                    <span class="fs-18 font-w500">8 AM</span>
                  </div>
                  <div class="badge-btn mb-4">
                    <span class="badge badge-xxl badge-primary light text-start"
                      >Breakfast with Mr. Cahyadee at<br />
                      Kopikitaktia</span
                    >
                  </div>
                  <div class="badge-btn mb-4">
                    <span class="badge badge-xxl badge-danger light text-start"><i class="fas fa-envelope me-2 scale2"></i>Check Inbox</span>
                  </div>
                  <div class="calender-time">
                    <span class="fs-18 font-w500">10 AM</span>
                  </div>
                  <div class="calender-time">
                    <span class="fs-18 font-w500">12 AM</span>
                  </div>
                  <div class="calender-time">
                    <span class="fs-18 font-w500">2 AM</span>
                  </div>
                  <div class="badge-btn mb-4">
                    <span class="badge badge-xxl badge-warning light text-start"
                      >Weekly Meeting Peterdraw <br />
                      Studios (PIC Mr. Mahmud)</span
                    >
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div> -->

  <div class="container-fluid">
    <!-- Add Project -->
    <div class="modal fade" id="addProjectSidebar">
      <div class="modal-dialog" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Create Project</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form>
              <div class="form-group">
                <label class="text-black font-w500">Project Name</label>
                <input type="text" class="form-control" />
              </div>
              <div class="form-group">
                <label class="text-black font-w500">Dadeline</label>
                <div class="cal-icon"><input type="date" class="form-control" /><i class="far fa-calendar-alt"></i></div>
              </div>
              <div class="form-group">
                <label class="text-black font-w500">Client Name</label>
                <input type="text" class="form-control" />
              </div>
              <div class="form-group">
                <button type="button" class="btn btn-primary">CREATE</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="col-xl-3 col-xxl-4">
        <div class="card">
          <div class="card-header border-0">
            <div>
              <h4 class="font-w600 text-black fs-20 mb-1">Projects Details</h4>
              <span class="font-w500 fs-18 mb-3">September, 1st Week</span>
            </div>
          </div>
          <div class="card-body">
            <div class="mb-3 pb-3 border-bottom">
              <div class="d-flex">
                <div class="cal-ic bgl-primary text-primary rounded">
                  <i class="fa fa-star" aria-hidden="true"></i>
                </div>
                <div>
                  <p class="font-w600 mb-0 ms-sm-4 ms-3"><RouterLink to="/post-details" class="text-black">Visual Graphic for Presentation to Client</RouterLink></p>
                </div>
              </div>
              <div class="row justify-content-between align-items-center mt-sm-4 mt-3">
                <ul class="users col-6 d-flex justify-content-start">
                  <li><img src="../../assets/images/profile/Untitled-4.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-5.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-7.jpg" alt="" /></li>
                </ul>
                <div class="col-6 fs-14 text-end">
                  <span>Aug 4, 2021</span>
                </div>
              </div>
            </div>
            <div class="mb-3 pb-3 border-bottom">
              <div class="d-flex">
                <div class="cal-ic bgl-warning text-warning rounded">
                  <i class="fa fa-star" aria-hidden="true"></i>
                </div>
                <div>
                  <p class="font-w600 mb-0 ms-sm-4 ms-3"><RouterLink to="/post-details" class="text-black">Usability testing for Fasto Web App v2</RouterLink></p>
                </div>
              </div>
              <div class="row justify-content-between align-items-center mt-sm-4 mt-3">
                <ul class="users col-6 d-flex justify-content-start">
                  <li><img src="../../assets/images/profile/Untitled-4.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-5.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-7.jpg" alt="" /></li>
                </ul>
                <div class="col-6 fs-14 text-end">
                  <span>Aug 4, 2021</span>
                </div>
              </div>
            </div>
            <div class="mb-3 pb-3 border-bottom">
              <div class="d-flex">
                <div class="cal-ic bgl-secondary text-secondary rounded">
                  <i class="fa fa-star" aria-hidden="true"></i>
                </div>
                <div>
                  <p class="font-w600 mb-0 ms-sm-4 ms-3"><RouterLink to="/post-details" class="text-black">Create A/B testing fro Fasto Mobile App</RouterLink></p>
                </div>
              </div>
              <div class="row justify-content-between align-items-center mt-sm-4 mt-3">
                <ul class="users col-6 d-flex justify-content-start">
                  <li><img src="../../assets/images/profile/Untitled-4.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-5.jpg" alt="" /></li>
                </ul>
                <div class="col-6 fs-14 text-end">
                  <span>Aug 4, 2021</span>
                </div>
              </div>
            </div>
            <div class="mb-3 pb-3 border-bottom">
              <div class="d-flex">
                <div class="cal-ic bgl-warning text-warning rounded">
                  <i class="fa fa-star" aria-hidden="true"></i>
                </div>
                <div>
                  <p class="font-w600 mb-0 ms-sm-4 ms-3"><RouterLink to="/post-details" class="text-black">Rebuild Code web using Laravel</RouterLink></p>
                </div>
              </div>
              <div class="row justify-content-between align-items-center mt-sm-4 mt-3">
                <ul class="users col-6 d-flex justify-content-start">
                  <li><img src="../../assets/images/profile/Untitled-4.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-5.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-7.jpg" alt="" /></li>
                </ul>
                <div class="col-6 fs-14 text-end">
                  <span>Aug 4, 2021</span>
                </div>
              </div>
            </div>
            <div class=" ">
              <div class="d-flex">
                <div class="cal-ic bgl-primary text-primary rounded">
                  <i class="fa fa-star" aria-hidden="true"></i>
                </div>
                <div>
                  <p class="font-w600 mb-0 ms-sm-4 ms-3"><RouterLink to="/post-details" class="text-black">Fixing Bugs</RouterLink></p>
                </div>
              </div>
              <div class="row justify-content-between align-items-center mt-sm-4 mt-3">
                <ul class="users col-6 d-flex justify-content-start">
                  <li><img src="../../assets/images/profile/Untitled-4.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-5.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-5.jpg" alt="" /></li>
                  <li><img src="../../assets/images/profile/Untitled-7.jpg" alt="" /></li>
                </ul>
                <div class="col-6 fs-14 text-end">
                  <span>Aug 4, 2021</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-xl-9 col-xxl-8">
        <div class="card dashboard-calendar">
          <div class="card-body">
            <div id="calendar" class="app-fullcalendar dashboard-calendar">
              <FullCalendar :options="calendarOptions" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
// @ts-nocheck
import { defineComponent } from "vue";
import "@fullcalendar/core";
import FullCalendar, { CalendarOptions, EventApi, DateSelectArg, EventClickArg } from "@fullcalendar/vue3";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import JobSelectOption from "@/elements/JobSelectOption.vue";
import { RouterLink } from "vue-router";

export default defineComponent({
  name: "calender_",
  components: {
    FullCalendar,
    JobSelectOption,
    RouterLink,
  },
  data() {
    return {
      calendarOptions: {
        plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
        headerToolbar: {
          left: "today",
          center: "title",
          right: "prev,next",
        },
        initialView: "dayGridMonth",
        initialEvents: "INITIAL_EVENTS",
        editable: true,
        selectable: true,
        selectMirror: true,
        dayMaxEvents: true,
        weekends: true,
        select: this.handleDateSelect,
        eventClick: this.handleEventClick,
        eventsSet: this.handleEvents,
        /* you can update a remote database when these fire:
                eventAdd:
                eventChange:
                eventRemove:
                */
        events: [
          {
            daysOfWeek: ["3"],
            title: "All Day Event",
          },
        ],
      } as CalendarOptions,
      currentEvents: [] as EventApi[],
    };
  },
  methods: {
    handleWeekendsToggle() {
      this.calendarOptions.weekends = !this.calendarOptions.weekends;
    },
    handleDateSelect(selectInfo: DateSelectArg) {
      let title = prompt("Please enter a new title for your event");
      let calendarApi = selectInfo.view.calendar;

      calendarApi.unselect(); // clear date selection

      if (title) {
        calendarApi.addEvent({
          id: createEventId(),
          title,
          start: selectInfo.startStr,
          end: selectInfo.endStr,
          allDay: selectInfo.allDay,
        });
      }
    },
    handleEventClick(clickInfo: EventClickArg) {
      if (confirm(`Are you sure you want to delete the event '${clickInfo.event.title}'`)) {
        clickInfo.event.remove();
      }
    },
    handleEvents(events: EventApi[]) {
      this.currentEvents = events;
    },
  },
});
</script>

<style>
.fc-toolbar-chunk {
  display: flex;
  align-items: center;
}
</style>
