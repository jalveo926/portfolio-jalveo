import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AquaSenseFlow } from '../aquasense/aquasense-flow';

@Component({
  imports: [RouterLink, AquaSenseFlow],
  templateUrl: './home.html',
})
export class Home {}
